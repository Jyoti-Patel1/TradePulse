import React from "react";
import { Link } from "react-router-dom";

function CreateTicket() {
  return (
    <div className="container">
      <div className="row p-5 mt-3 mb-5">
        <h1 className="fs-2 mb-5">
          To get help, select a relevant TradePulse topic
        </h1>

        {/* Column 1: Account & Wallet */}
        <div className="col-md-4 p-3">
          <h4 className="fs-5 mb-3">
            <i className="fa fa-user-circle me-2" aria-hidden="true"></i>
            Account &amp; Authentication
          </h4>
          <div className="d-flex flex-column gap-2">
            <Link
              to="/signup"
              style={{ textDecoration: "none", lineHeight: "2" }}
            >
              Creating a TradePulse Account
            </Link>
            <Link
              to="/signup"
              style={{ textDecoration: "none", lineHeight: "2" }}
            >
              Logging into Your Personal Dashboard
            </Link>
            <Link
              to="/signup"
              style={{ textDecoration: "none", lineHeight: "2" }}
            >
              Managing Session &amp; Logout
            </Link>
            <Link
              to="/pricing"
              style={{ textDecoration: "none", lineHeight: "2" }}
            >
              Virtual Capital &amp; Free Plans
            </Link>
          </div>
        </div>

        {/* Column 2: Watchlist & Trading */}
        <div className="col-md-4 p-3">
          <h4 className="fs-5 mb-3">
            <i className="fa fa-line-chart me-2" aria-hidden="true"></i>
            Watchlist &amp; Simulated Orders
          </h4>
          <div className="d-flex flex-column gap-2">
            <Link
              to="/signup"
              style={{ textDecoration: "none", lineHeight: "2" }}
            >
              Searching &amp; Adding NSE Stocks
            </Link>
            <Link
              to="/signup"
              style={{ textDecoration: "none", lineHeight: "2" }}
            >
              Placing Simulated Buy &amp; Sell Orders
            </Link>
            <Link
              to="/signup"
              style={{ textDecoration: "none", lineHeight: "2" }}
            >
              How FIFO Sell Validation Works
            </Link>
            <Link
              to="/signup"
              style={{ textDecoration: "none", lineHeight: "2" }}
            >
              Tracking Live Holdings &amp; P&amp;L Charts
            </Link>
          </div>
        </div>

        {/* Column 3: AI Reports & Analytics */}
        <div className="col-md-4 p-3">
          <h4 className="fs-5 mb-3">
            <i className="fa fa-microchip me-2" aria-hidden="true"></i>
            AI Reports &amp; Risk Diagnostics
          </h4>
          <div className="d-flex flex-column gap-2">
            <Link
              to="/signup"
              style={{ textDecoration: "none", lineHeight: "2" }}
            >
              Next-Session Price Range Forecasting
            </Link>
            <Link
              to="/signup"
              style={{ textDecoration: "none", lineHeight: "2" }}
            >
              Understanding RSI-14 &amp; SMA Signals
            </Link>
            <Link
              to="/signup"
              style={{ textDecoration: "none", lineHeight: "2" }}
            >
              Portfolio Health &amp; Concentration Alerts
            </Link>
            <Link
              to="/about"
              style={{ textDecoration: "none", lineHeight: "2" }}
            >
              Educational &amp; Non-Advisory Guidelines
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
