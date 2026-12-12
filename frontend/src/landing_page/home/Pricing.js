import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-4">
          <h1 className="mb-3 fs-2">Zero-cost learning</h1>
          <p className="text-muted">
            Practice equity trading with live market quotes and run unlimited AI
            portfolio diagnostics—completely free for learners.
          </p>
        </div>

        <div className="col-md-2"></div>

        <div className="col-md-6 mb-5">
          <div className="row text-center">
            <div className="col p-4 border">
              <h1 className="mb-3">₹0</h1>
              <p className="text-muted mb-0">
                Virtual paper trading &amp; live NSE watchlists
              </p>
            </div>
            <div className="col p-4 border">
              <h1 className="mb-3">Free</h1>
              <p className="text-muted mb-0">
                AI price forecasts &amp; portfolio health audits
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
