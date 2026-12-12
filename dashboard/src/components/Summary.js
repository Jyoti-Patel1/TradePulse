import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";

const Summary = () => {
  const { refreshTrigger } = useContext(GeneralContext);

  const [fundsSummary, setFundsSummary] = useState({
    availableMargin: 0,
    usedMargin: 0,
    openingBalance: 0,
  });
  const [holdings, setHoldings] = useState([]);

  const user = JSON.parse(localStorage.getItem("tp_user") || "{}");
  const displayName = user.name || "Trader";

  useEffect(() => {
    const token = localStorage.getItem("tp_token");
    const config = token
      ? { headers: { Authorization: `Bearer ${token}` } }
      : {};

    axios
      .get("http://localhost:3002/funds", config)
      .then((res) => {
        setFundsSummary({
          availableMargin: Number(res.data.availableMargin ?? 0),
          usedMargin: Number(res.data.usedMargin ?? 0),
          openingBalance: Number(res.data.openingBalance ?? 0),
        });
      })
      .catch((err) => console.error("Summary funds fetch error:", err));

    axios
      .get("http://localhost:3002/allHoldings", config)
      .then((res) => {
        setHoldings(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => console.error("Summary holdings fetch error:", err));
  }, [refreshTrigger]);

  const formatCompactINR = (val) => {
    const num = Number(val || 0);
    if (Math.abs(num) >= 100000) {
      return `₹${(num / 100000).toFixed(2)}L`;
    }
    if (Math.abs(num) >= 1000) {
      return `₹${(num / 1000).toFixed(2)}k`;
    }
    return `₹${num.toFixed(2)}`;
  };

  const totalInvestment = holdings.reduce(
    (sum, item) => sum + Number(item.avg || 0) * Number(item.qty || 0),
    0,
  );
  const currentValue = holdings.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 0),
    0,
  );
  const pnl = currentValue - totalInvestment;
  const pnlPct = totalInvestment > 0 ? (pnl / totalInvestment) * 100 : 0;
  const isProfit = pnl >= 0;

  return (
    <>
      <div className="username">
        <h6>Hi, {displayName}!</h6>
        <hr className="divider" />
      </div>

      {/* Live Equity Section (from MongoDB /funds) */}
      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{formatCompactINR(fundsSummary.availableMargin)}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used{" "}
              <span>{formatCompactINR(fundsSummary.usedMargin)}</span>
            </p>
            <p>
              Opening balance{" "}
              <span>{formatCompactINR(fundsSummary.openingBalance)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      {/* Live Holdings Section (from MongoDB /allHoldings + yfinance LTP) */}
      <div className="section">
        <span>
          <p>Holdings ({holdings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={isProfit ? "profit" : "loss"}>
              {formatCompactINR(pnl)}{" "}
              <small>
                {isProfit ? "+" : ""}
                {pnlPct.toFixed(2)}%
              </small>
            </h3>
            <p>P&amp;L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{formatCompactINR(currentValue)}</span>
            </p>
            <p>
              Investment <span>{formatCompactINR(totalInvestment)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
