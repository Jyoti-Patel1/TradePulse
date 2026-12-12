import React from "react";
import { Link } from "react-router-dom";

function Brokerage() {
  return (
    <div className="container">
      <div className="row p-5 mt-4 text-center border-top">
        <div className="col-md-8 p-4 text-start">
          <Link to="/signup" style={{ textDecoration: "none" }}>
            <h3 className="fs-5 mb-3">Platform Capabilities & Limits</h3>
          </Link>
          <ul
            style={{ lineHeight: "2.3", fontSize: "14px" }}
            className="text-muted"
          >
            <li>
              <strong>Simulated Order Execution:</strong> Unlimited virtual Buy
              and Sell orders with instant MongoDB ledger updates and FIFO lot
              tracking.
            </li>
            <li>
              <strong>Live Market Data:</strong> Real-time NSE/BSE quotes,
              percent changes, and interactive custom watchlists (up to 50
              symbols).
            </li>
            <li>
              <strong>AI Price Forecasting:</strong> Machine-learning price
              range estimates, 7-day vs. 21-day SMA trends, and RSI-14
              diagnostics.
            </li>
            <li>
              <strong>Educational Purpose Only:</strong> All balances, trades,
              and AI signals are simulated for learning and research—no real
              brokerage or statutory taxes apply.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
