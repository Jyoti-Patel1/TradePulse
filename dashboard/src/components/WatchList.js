import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Tooltip, Grow } from "@mui/material";
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
} from "@mui/icons-material";

import GeneralContext from "./GeneralContext";
import { DoughnoutChart } from "./DoughnoutChart";

const DEFAULT_SYMBOLS = [
  "INFY",
  "ONGC",
  "TCS",
  "KPITTECH",
  "QUICKHEAL",
  "RELIANCE",
  "WIPRO",
  "M&M",
  "HDFCBANK",
  "ICICIBANK",
  "SBIN",
  "ITC",
  "LT",
];

const WatchList = () => {
  const [symbols, setSymbols] = useState(() => {
    try {
      const saved = localStorage.getItem("tp_watchlist");
      return saved ? JSON.parse(saved) : DEFAULT_SYMBOLS;
    } catch {
      return DEFAULT_SYMBOLS;
    }
  });
  const [watchlist, setWatchlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

  useEffect(() => {
    localStorage.setItem("tp_watchlist", JSON.stringify(symbols));
  }, [symbols]);

  useEffect(() => {
    const fetchQuotes = () => {
      if (symbols.length === 0) {
        setWatchlist([]);
        return;
      }
      axios
        .get(
          `http://localhost:3002/liveQuotes?symbols=${encodeURIComponent(
            symbols.join(","),
          )}`,
        )
        .then((res) => {
          if (Array.isArray(res.data)) {
            setWatchlist(res.data);
          }
        })
        .catch((err) => console.error("WatchList quote error:", err));
    };

    fetchQuotes();
    const interval = setInterval(fetchQuotes, 30000);
    return () => clearInterval(interval);
  }, [symbols]);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    setSearchError("");
    if (!trimmed) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const delayTimer = setTimeout(() => {
      axios
        .get(
          `http://localhost:3002/searchStocks/${encodeURIComponent(trimmed)}`,
        )
        .then((res) => {
          setSearchResults(Array.isArray(res.data) ? res.data : []);
          setIsSearching(false);
        })
        .catch(() => {
          setSearchResults([]);
          setIsSearching(false);
        });
    }, 300);

    return () => clearTimeout(delayTimer);
  }, [searchQuery]);

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setSearchError("");
  };

  const handleAddSymbol = async (symName) => {
    const clean = symName
      .trim()
      .toUpperCase()
      .replace(".NS", "")
      .replace(".BO", "");
    if (!clean) return;

    if (!symbols.includes(clean)) {
      setSymbols((prev) => [clean, ...prev]);
    }
    clearSearch();
  };

  const filteredWatchlist = watchlist.filter((stock) =>
    stock.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  const labels = filteredWatchlist.map((stock) => stock.name);
  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: filteredWatchlist.map((stock) => stock.price),
        backgroundColor: [
          "#c92a2a",
          "#1864ab",
          "#d97706",
          "#087f5b",
          "#5f3dc4",
          "#c2410c",
          "#a61e4d",
          "#0b7285",
          "#2b8a3e",
        ],
        borderColor: [
          "#991b1b",
          "#1e3a8a",
          "#b45309",
          "#065f46",
          "#4c1d95",
          "#9a3412",
          "#831843",
          "#155e75",
          "#1b4332",
        ],
        borderWidth: 2,
      },
    ],
  };

  const cleanTypedSymbol = searchQuery.trim().toUpperCase();

  return (
    <div
      className="watchlist-container"
      style={{ position: "relative", zIndex: 20 }}
    >
      <div
        className="search-container"
        style={{
          position: "relative",
          zIndex: 30,
          display: "flex",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg: infy, tata, zomato, sbin..."
          className="search"
          autoComplete="off"
          style={{
            color: "#0f172a",
            fontWeight: "600",
            paddingRight: "75px",
          }}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              clearSearch();
            } else if (e.key === "Enter" && cleanTypedSymbol) {
              handleAddSymbol(cleanTypedSymbol);
            }
          }}
        />
        {cleanTypedSymbol !== "" && (
          <button
            type="button"
            onClick={clearSearch}
            title="Clear search (Esc)"
            style={{
              position: "absolute",
              right: "58px",
              background: "#e2e8f0",
              color: "#334155",
              border: "none",
              borderRadius: "50%",
              width: "20px",
              height: "20px",
              fontSize: "11px",
              fontWeight: "700",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ✕
          </button>
        )}
        <span className="counts">{watchlist.length} / 50</span>
      </div>

      {cleanTypedSymbol !== "" && (
        <div
          style={{
            position: "relative",
            background: "#fff",
            borderBottom: "1px solid #cbd5e1",
            boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
            maxHeight: "250px",
            overflowY: "auto",
            zIndex: 100,
          }}
        >
          {searchError && (
            <div
              style={{
                padding: "8px 14px",
                background: "#fef2f2",
                color: "#b91c1c",
                fontSize: "12px",
                fontWeight: "600",
                borderBottom: "1px solid #fecaca",
              }}
            >
              {searchError}
            </div>
          )}

          {!symbols.includes(cleanTypedSymbol) && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 14px",
                background: "#f8fafc",
                borderBottom: "1px solid #e2e8f0",
                fontSize: "12px",
              }}
            >
              <span>
                Add NSE Ticker:{" "}
                <strong style={{ color: "#0f172a" }}>{cleanTypedSymbol}</strong>
              </span>
              <button
                type="button"
                onClick={() => handleAddSymbol(cleanTypedSymbol)}
                style={{
                  background: "#16a34a",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  padding: "4px 10px",
                  fontSize: "11px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                + Add {cleanTypedSymbol}
              </button>
            </div>
          )}

          {isSearching ? (
            <p
              style={{
                padding: "10px 14px",
                fontSize: "12px",
                color: "#64748b",
              }}
            >
              Searching NSE/BSE companies...
            </p>
          ) : (
            searchResults.map((item) => {
              const alreadyAdded = symbols.includes(item.name.toUpperCase());
              return (
                <div
                  key={item.symbol}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 14px",
                    borderBottom: "1px solid #f1f5f9",
                    fontSize: "12px",
                  }}
                >
                  <div>
                    <strong style={{ color: "#0f172a" }}>{item.name}</strong>
                    <span
                      style={{
                        marginLeft: "6px",
                        color: "#64748b",
                        fontSize: "11px",
                      }}
                    >
                      {item.shortname}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={alreadyAdded}
                    onClick={() => handleAddSymbol(item.name)}
                    style={{
                      background: alreadyAdded ? "#e2e8f0" : "#2563eb",
                      color: alreadyAdded ? "#475569" : "#fff",
                      border: "none",
                      borderRadius: "4px",
                      padding: "4px 10px",
                      fontSize: "11px",
                      fontWeight: "600",
                      cursor: alreadyAdded ? "default" : "pointer",
                    }}
                  >
                    {alreadyAdded ? "Added" : "+ Add"}
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}

      <ul className="list">
        {filteredWatchlist.map((stock, index) => (
          <WatchListItem stock={stock} key={index} />
        ))}
      </ul>

      {filteredWatchlist.length > 0 && <DoughnoutChart data={data} />}
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  return (
    <li
      onMouseEnter={() => setShowWatchlistActions(true)}
      onMouseLeave={() => setShowWatchlistActions(false)}
    >
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

const WatchListActions = ({ uid }) => {
  const generalContext = useContext(GeneralContext);
  const navigate = useNavigate();

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };

  const handleSellClick = () => {
    generalContext.openSellWindow(uid);
  };

  const handleAnalyticsClick = () => {
    navigate(`/apps?symbol=${encodeURIComponent(uid)}`);
  };

  return (
    <span className="actions">
      <span>
        <Tooltip
          title="Buy (B)"
          placement="top"
          arrow
          TransitionComponent={Grow}
          onClick={handleBuyClick}
        >
          <button className="buy">Buy</button>
        </Tooltip>
        <Tooltip
          title="Sell (S)"
          placement="top"
          arrow
          TransitionComponent={Grow}
          onClick={handleSellClick}
        >
          <button className="sell">Sell</button>
        </Tooltip>
        <Tooltip
          title="Analytics (A)"
          placement="top"
          arrow
          TransitionComponent={Grow}
          onClick={handleAnalyticsClick}
        >
          <button className="action">
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};
