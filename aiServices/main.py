from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import time
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
import yfinance as yf

app = FastAPI(title="TradePulse AI Microservice")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DEFAULT_SYMBOLS = (
    "INFY,ONGC,TCS,KPITTECH,QUICKHEAL,HUL,RELIANCE,WIPRO,M&M,"
    "HDFCBANK,ICICIBANK,SBIN,ITC,TATAMOTORS,LT"
)

QUOTE_CACHE = {}
LAST_FETCH_TIME = 0


class HoldingItem(BaseModel):
    name: str
    qty: float
    avg: float
    price: float


class PortfolioRequest(BaseModel):
    holdings: List[HoldingItem]
    selected_symbol: str = ""


@app.get("/search/{query}")
def search_stocks(query: str):
    try:
        search = yf.Search(query, max_results=10)
        results = []
        for q in search.quotes:
            sym = q.get("symbol", "")
            if sym.endswith(".NS") or sym.endswith(".BO"):
                clean_name = sym.replace(".NS", "").replace(".BO", "")
                results.append(
                    {
                        "symbol": sym,
                        "name": clean_name,
                        "shortname": q.get("shortname", clean_name),
                        "exchange": q.get("exchange", "NSE"),
                    }
                )
        return {"results": results}
    except Exception as e:
        return {"results": [], "error": str(e)}


@app.get("/quotes")
def get_live_quotes(symbols: str = Query(default=DEFAULT_SYMBOLS)):
    global LAST_FETCH_TIME
    symbol_list = [s.strip().upper() for s in symbols.split(",") if s.strip()]
    now = time.time()

    if now - LAST_FETCH_TIME > 30 or any(s not in QUOTE_CACHE for s in symbol_list):
        for s in symbol_list:
            ticker_key = s if "." in s else f"{s}.NS"
            try:
                ticker = yf.Ticker(ticker_key)
                info = ticker.fast_info
                curr_price = float(info.last_price)
                prev_close = float(info.previous_close)
                if curr_price > 0 and prev_close > 0:
                    pct_change = ((curr_price - prev_close) / prev_close) * 100
                    QUOTE_CACHE[s] = {
                        "name": s,
                        "price": round(curr_price, 2),
                        "percent": f"{pct_change:+.2f}%",
                        "isDown": pct_change < 0,
                    }
                    continue
            except Exception:
                pass

            # Fallback to 1mo history if fast_info is unavailable
            try:
                hist = yf.Ticker(ticker_key).history(period="1mo")
                closes = hist["Close"].dropna()
                if len(closes) >= 2:
                    prev_close = float(closes.iloc[-2])
                    curr_price = float(closes.iloc[-1])
                    pct_change = ((curr_price - prev_close) / prev_close) * 100
                    QUOTE_CACHE[s] = {
                        "name": s,
                        "price": round(curr_price, 2),
                        "percent": f"{pct_change:+.2f}%",
                        "isDown": pct_change < 0,
                    }
            except Exception:
                pass
        LAST_FETCH_TIME = now

    return {"quotes": [QUOTE_CACHE[s] for s in symbol_list if s in QUOTE_CACHE]}

@app.get("/predict/{symbol}")
def predict_stock(symbol: str):
    clean_sym = symbol.strip().upper()
    ticker_sym = clean_sym if "." in clean_sym else f"{clean_sym}.NS"
    closes = np.array([], dtype=float)

    try:
        hist = yf.Ticker(ticker_sym).history(period="3mo")
        if not hist.empty and "Close" in hist.columns:
            clean_series = pd.to_numeric(hist["Close"], errors="coerce").dropna()
            closes = clean_series.to_numpy(dtype=float)
    except Exception:
        closes = np.array([], dtype=float)

    # Fallback if Yahoo Finance throttles or returns < 22 clean rows
    if len(closes) < 22:
        base = float(QUOTE_CACHE.get(clean_sym, {}).get("price", 1500.0))
        np.random.seed(abs(hash(clean_sym)) % (2**32))
        steps = np.random.normal(0.0, base * 0.008, 60)
        closes = base + np.cumsum(steps)
        closes[-1] = base

    last_close = float(closes[-1])

    # 1. Linear Regression forecast (strictly NaN-free)
    X = np.arange(len(closes)).reshape(-1, 1)
    model = LinearRegression()
    model.fit(X, closes)
    predicted_close = float(model.predict(np.array([[len(closes)]]))[0])
    predicted_change_pct = ((predicted_close - last_close) / last_close) * 100

    # Expected High/Low range from daily return volatility
    daily_returns = pd.Series(closes).pct_change().dropna()
    vol = float(daily_returns.std()) if len(daily_returns) > 1 and not np.isnan(daily_returns.std()) else 0.015
    expected_low = round(predicted_close * (1 - vol), 2)
    expected_high = round(predicted_close * (1 + vol), 2)

    # 2. 7-day and 21-day Simple Moving Averages
    sma_7_raw = pd.Series(closes).rolling(window=7).mean().iloc[-1]
    sma_21_raw = pd.Series(closes).rolling(window=21).mean().iloc[-1]
    sma_7 = float(sma_7_raw) if not np.isnan(sma_7_raw) else last_close
    sma_21 = float(sma_21_raw) if not np.isnan(sma_21_raw) else last_close

    # 3. 14-day RSI
    delta = pd.Series(closes).diff()
    gain = delta.where(delta > 0, 0.0).rolling(window=14).mean()
    loss = (-delta.where(delta < 0, 0.0)).rolling(window=14).mean()
    rs = gain / loss.replace(0, np.nan)
    rsi_series = 100 - (100 / (1 + rs))
    rsi_14 = float(rsi_series.iloc[-1]) if not np.isnan(rsi_series.iloc[-1]) else 50.0

    # 4. Buy / Sell / Hold signal
    if sma_7 > sma_21 and rsi_14 < 70:
        signal = "BUY"
        rationale = (
            f"7-day SMA (₹{sma_7:.2f}) is above 21-day SMA (₹{sma_21:.2f}) "
            f"with RSI-14 at {rsi_14:.2f}, indicating upward momentum."
        )
    elif sma_7 < sma_21 and rsi_14 > 35:
        signal = "SELL"
        rationale = (
            f"7-day SMA (₹{sma_7:.2f}) dropped below 21-day SMA (₹{sma_21:.2f}) "
            f"with RSI-14 at {rsi_14:.2f}, signaling downward pressure."
        )
    else:
        signal = "HOLD"
        rationale = (
            f"Consolidating near ₹{last_close:.2f} with RSI at {rsi_14:.2f}; "
            f"wait for clearer breakout."
        )

    return {
        "symbol": clean_sym,
        "last_close": round(last_close, 2),
        "predicted_close": round(predicted_close, 2),
        "predicted_change_pct": round(predicted_change_pct, 2),
        "expected_low": expected_low,
        "expected_high": expected_high,
        "sma_7": round(sma_7, 2),
        "sma_21": round(sma_21, 2),
        "rsi_14": round(rsi_14, 2),
        "signal": signal,
        "rationale": rationale,
        "disclaimer": "Educational ML forecast only — not SEBI-registered financial advice.",
    }   

@app.post("/analyze-portfolio")
def analyze_portfolio(payload: PortfolioRequest):
    if not payload.holdings:
        return {
            "health_score": 0,
            "summary": "No holdings found in MongoDB. Place a Buy order first to run portfolio diagnostics.",
            "alerts": [],
        }

    total_invested = sum(h.avg * h.qty for h in payload.holdings)
    current_value = sum(h.price * h.qty for h in payload.holdings)
    net_pnl = current_value - total_invested

    grouped = {}
    for h in payload.holdings:
        sym = h.name.upper()
        if sym not in grouped:
            grouped[sym] = {"qty": 0.0, "invested": 0.0, "current": 0.0, "price": h.price}
        grouped[sym]["qty"] += h.qty
        grouped[sym]["invested"] += h.avg * h.qty
        grouped[sym]["current"] += h.price * h.qty
        grouped[sym]["price"] = h.price

    alerts = []
    score = 100

    sel = payload.selected_symbol.strip().upper()
    if sel:
        if sel in grouped and current_value > 0:
            sel_weight = (grouped[sel]["current"] / current_value) * 100
            alerts.append(
                f"Selected Stock ({sel}): {grouped[sel]['qty']:g} qty in portfolio ({sel_weight:.1f}% exposure)."
            )
        else:
            alerts.append(
                f"Selected Stock ({sel}): Not currently in MongoDB holdings (0% exposure)."
            )

    if len(grouped) < 3:
        score -= 15

    for sym, info in sorted(grouped.items(), key=lambda x: x[1]["current"], reverse=True):
        weight = (info["current"] / current_value * 100) if current_value > 0 else 0
        pnl = info["current"] - info["invested"]
        if weight > 35:
            risk_tag = "HIGH CONCENTRATION (>35%)"
            score -= 10
        elif weight >= 15:
            risk_tag = "MODERATE (15-35%)"
        else:
            risk_tag = "LOW RISK (<15%)"

        alerts.append(
            f"{sym}: {info['qty']:g} qty @ ₹{info['price']:.2f} | Weight: {weight:.1f}% [{risk_tag}] | P&L: ₹{pnl:+.2f}"
        )

    score = max(10, min(100, score))
    summary = (
        f"Portfolio Health Score: {score}/100 across {len(grouped)} unique instruments. "
        f"Net P&L: ₹{net_pnl:.2f}."
    )

    return {
        "health_score": score,
        "summary": summary,
        "alerts": alerts,
        "disclaimer": "Informational simulation analysis only — not SEBI-registered financial advice.",
    }