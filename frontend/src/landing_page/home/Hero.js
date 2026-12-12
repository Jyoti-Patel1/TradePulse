import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container py-5 border-bottom">
      <div className="row text-center py-4">
        <div className="col-lg-8 mx-auto">
          <span className="badge bg-primary-subtle text-primary px-3 py-2 mb-3">
            AI-POWERED PAPER TRADING &amp; ANALYTICS
          </span>
          <h1 className="display-5 fw-bold text-dark mb-3">
            Practice smarter equity trading with TradePulse
          </h1>
          <p className="fs-5 text-muted mb-4">
            Stream live NSE market quotes, execute zero-risk simulated orders,
            and inspect ML price forecasts &amp; portfolio health diagnostics in
            one workspace.
          </p>
          <Link
            to="/signup"
            className="btn btn-primary fs-5 px-4 py-2"
            style={{ borderRadius: "6px" }}
          >
            Launch Trading Terminal
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;
