import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

const DEFAULT_WATCHLIST_SYMBOLS = [
  "INFY",
  "ONGC",
  "TCS",
  "KPITTECH",
  "QUICKHEAL",
  "WIPRO",
  "M&M",
  "RELIANCE",
  "HDFCBANK",
  "ICICIBANK",
  "SBIN",
  "ITC",
  "LT",
];

const Apps = () => {
  const [searchParams] = useSearchParams();
  const urlSymbol = searchParams.get("symbol");

  const [selectedSymbol, setSelectedSymbol] = useState(
    urlSymbol ? urlSymbol.toUpperCase() : "TCS",
  );
  const [prediction, setPrediction] = useState(null);
  const [portfolioReport, setPortfolioReport] = useState(null);
  const [loadingPred, setLoadingPred] = useState(false);
  const [loadingPort, setLoadingPort] = useState(false);

  useEffect(() => {
    if (urlSymbol) {
      setSelectedSymbol(urlSymbol.toUpperCase());
      setPrediction(null);
    }
  }, [urlSymbol]);

  // Merge saved watchlist symbols with any symbol passed via URL
  const savedWatchlist = JSON.parse(
    localStorage.getItem("tp_watchlist") || "[]",
  );
  const symbolOptions = Array.from(
    new Set([selectedSymbol, ...savedWatchlist, ...DEFAULT_WATCHLIST_SYMBOLS]),
  );

  const runStockPrediction = async () => {
    setLoadingPred(true);
    try {
      const res = await axios.get(
        `http://localhost:3002/ai/predict/${encodeURIComponent(
          selectedSymbol,
        )}`,
      );
      if (res.data?.error) {
        alert(res.data.error);
      } else {
        setPrediction(res.data);
      }
    } catch (err) {
      alert(
        "Make sure both Express (3002) and FastAPI AI Service (8000) are running.",
      );
    } finally {
      setLoadingPred(false);
    }
  };

  const runPortfolioHealth = async () => {
    setLoadingPort(true);
    try {
      const res = await axios.get(
        `http://localhost:3002/ai/portfolio-health?symbol=${encodeURIComponent(
          selectedSymbol,
        )}`,
      );
      if (res.data && Array.isArray(res.data.alerts)) {
        setPortfolioReport(res.data);
      } else {
        setPortfolioReport({
          summary: res.data?.message || "Portfolio report unavailable.",
          alerts: [],
          disclaimer:
            "Check that Express (3002) and FastAPI (8000) are running.",
        });
      }
    } catch (err) {
      setPortfolioReport({
        summary: "Could not reach AI Portfolio Service.",
        alerts: [],
        disclaimer: "Ensure backend (3002) and aiServices (8000) are running.",
      });
    } finally {
      setLoadingPort(false);
    }
  };

  const signalColor = (sig) => {
    if (sig === "BUY") return "#2e7d32";
    if (sig === "SELL") return "#c62828";
    return "#ef6c00";
  };

  const changePct =
    prediction?.predicted_change_pct ?? prediction?.expected_change_pct;
  const lowVal = prediction?.expected_low ?? prediction?.predicted_low;
  const highVal = prediction?.expected_high ?? prediction?.predicted_high;

  return (
    <div style={{ padding: "20px" }}>
      <h3 style={{ marginBottom: "6px" }}>TradePulse AI Intelligence Hub</h3>
      <p style={{ color: "#666", marginBottom: "22px" }}>
        Powered by Python FastAPI + scikit-learn Microservice (Port 8000) &
        Express Gateway (Port 3002)
      </p>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {/* Card 1: Stock Price Prediction */}
        <div
          style={{
            flex: "1 1 320px",
            border: "1px solid #e0e0e0",
            borderRadius: "8px",
            padding: "18px",
          }}
        >
          <h5>1. AI Stock Price Forecast & Technical Signal</h5>
          <p style={{ fontSize: "13px", color: "#555" }}>
            Forecasts next-session High/Low price range and Buy/Sell/Hold signal
            using Linear Regression & SMA/RSI.
          </p>

          <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
            <select
              value={selectedSymbol}
              onChange={(e) => setSelectedSymbol(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid #ccc",
                flex: 1,
              }}
            >
              {symbolOptions.map((sym) => (
                <option key={sym} value={sym}>
                  {sym}
                </option>
              ))}
            </select>
            <button
              onClick={runStockPrediction}
              disabled={loadingPred}
              style={{
                background: "#387ed1",
                color: "#fff",
                border: "none",
                padding: "8px 16px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              {loadingPred ? "Forecasting..." : "Predict"}
            </button>
          </div>

          {prediction && (
            <div
              style={{
                background: "#f8f9fa",
                padding: "14px",
                borderRadius: "6px",
                borderLeft: `4px solid ${signalColor(prediction.signal)}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <strong>{prediction.symbol} Forecast</strong>
                <span
                  style={{
                    background: signalColor(prediction.signal),
                    color: "#fff",
                    padding: "2px 10px",
                    borderRadius: "12px",
                    fontSize: "12px",
                    fontWeight: "bold",
                  }}
                >
                  {prediction.signal}
                </span>
              </div>
              <p style={{ margin: "10px 0 4px", fontSize: "14px" }}>
                Last Close: <strong>₹{prediction.last_close}</strong> →
                Predicted Close: <strong>₹{prediction.predicted_close}</strong>{" "}
                ({changePct >= 0 ? "+" : ""}
                {changePct}%)
              </p>
              <p style={{ margin: "4px 0", fontSize: "14px" }}>
                Expected Range: <strong>₹{lowVal}</strong> (Low) –{" "}
                <strong>₹{highVal}</strong> (High) | RSI-14:{" "}
                <strong>{prediction.rsi_14}</strong>
              </p>
              <p
                style={{
                  margin: "8px 0 4px",
                  fontSize: "13px",
                  color: "#333",
                }}
              >
                {prediction.rationale || prediction.reason}
              </p>
              <small style={{ color: "#777" }}>{prediction.disclaimer}</small>
            </div>
          )}
        </div>

        {/* Card 2: Portfolio Health & Risk Analyzer */}
        <div
          style={{
            flex: "1 1 320px",
            border: "1px solid #e0e0e0",
            borderRadius: "8px",
            padding: "18px",
          }}
        >
          <h5>2. AI Portfolio Health & Risk Analyzer</h5>
          <p style={{ fontSize: "13px", color: "#555" }}>
            Reads your live MongoDB holdings and checks single-stock
            concentration, diversification, and P&L.
          </p>

          <button
            onClick={runPortfolioHealth}
            disabled={loadingPort}
            style={{
              background: "#387ed1",
              color: "#fff",
              border: "none",
              padding: "8px 16px",
              borderRadius: "4px",
              cursor: "pointer",
              marginBottom: "16px",
            }}
          >
            {loadingPort ? "Analyzing..." : "Analyze MongoDB Portfolio"}
          </button>

          {portfolioReport && (
            <div
              style={{
                background: "#f8f9fa",
                padding: "14px",
                borderRadius: "6px",
                borderLeft: "4px solid #387ed1",
              }}
            >
              <p style={{ margin: "0 0 8px", fontWeight: "bold" }}>
                {portfolioReport.summary}
              </p>
              <ul
                style={{
                  paddingLeft: "18px",
                  margin: "6px 0",
                  fontSize: "13px",
                }}
              >
                {(portfolioReport.alerts || []).map((alertItem, idx) => (
                  <li key={idx} style={{ marginBottom: "4px" }}>
                    {alertItem}
                  </li>
                ))}
              </ul>
              <small style={{ color: "#777" }}>
                {portfolioReport.disclaimer}
              </small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Apps;
