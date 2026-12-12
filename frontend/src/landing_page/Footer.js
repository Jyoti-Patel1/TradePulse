import React from "react";

function Footer() {
  return (
    <footer
      className="border-top mt-5"
      style={{ backgroundColor: "#f8fafc", color: "#475569" }}
    >
      <div className="container py-5">
        <div className="row g-4">
          {/* Column 1: Brand & Overview */}
          <div className="col-md-5">
            <img
              src="/Media/images/logo.png"
              alt="TradePulse Logo"
              style={{ width: "165px" }}
            />
            <p
              className="mt-3 mb-2"
              style={{ fontSize: "14px", lineHeight: "1.7" }}
            >
              AI-assisted virtual stock trading and portfolio analytics platform
              built on a MERN + Python FastAPI architecture.
            </p>
            <p className="text-muted mb-0" style={{ fontSize: "13px" }}>
              &copy; 2026 TradePulse. Built by Jyoti Patel.
            </p>
          </div>

          {/* Column 2: Platform (Static Text, No Links) */}
          <div className="col-md-3">
            <h6 className="fw-bold text-dark mb-3">Platform</h6>
            <ul
              className="list-unstyled d-flex flex-column gap-2 mb-0"
              style={{ fontSize: "14px" }}
            >
              <li>Virtual Paper Trading</li>
              <li>About TradePulse</li>
              <li>Zero-Fee Learning Plans</li>
              <li>Account &amp; Watchlist</li>
            </ul>
          </div>

          {/* Column 3: Core Modules (Static Text, No Links) */}
          <div className="col-md-4">
            <h6 className="fw-bold text-dark mb-3">Core Modules</h6>
            <ul
              className="list-unstyled d-flex flex-column gap-2 mb-0"
              style={{ fontSize: "14px" }}
            >
              <li>Live NSE Watchlist &amp; Market Quotes</li>
              <li>AI Price Range &amp; RSI-14 Signals</li>
              <li>Holdings &amp; Real-Time P&amp;L Tracker</li>
              <li>FIFO Order Ledger &amp; Risk Diagnostics</li>
            </ul>
          </div>
        </div>

        {/* Bottom Educational Disclaimer */}
        <div
          className="mt-4 pt-3 border-top text-muted"
          style={{ fontSize: "12px", lineHeight: "1.7" }}
        >
          <p className="mb-1">
            <strong>Educational Simulation Disclaimer:</strong> TradePulse is a
            simulated equity trading and machine-learning analytics project. All
            account balances, buy/sell executions, and price forecasts are
            virtual and do not involve real financial transactions.
          </p>
          <p className="mb-0">
            Market quotes are fetched from public feeds (Yahoo Finance) for
            learning and analysis only and do not constitute SEBI-registered
            investment advice.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
