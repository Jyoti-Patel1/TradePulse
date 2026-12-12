import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row align-items-center">
        {/* Custom TradePulse Signal Preview Card replacing Zerodha's Varsity SVG */}
        <div className="col-md-6 p-4">
          <div className="p-4 border rounded-4 shadow-sm bg-white">
            <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
              <div>
                <span className="badge bg-primary-subtle text-primary mb-1">
                  SAMPLE AI DIAGNOSTIC
                </span>
                <h5 className="fw-bold mb-0 text-dark">
                  Technical Indicator Breakdown
                </h5>
              </div>
              <span className="badge bg-success px-3 py-2">BUY SIGNAL</span>
            </div>

            <div className="d-flex justify-content-between py-2 border-bottom">
              <span className="text-muted">7-Day vs. 21-Day SMA</span>
              <span className="fw-semibold text-success">
                Bullish Crossover (+1.8%)
              </span>
            </div>
            <div className="d-flex justify-content-between py-2 border-bottom">
              <span className="text-muted">14-Day RSI Momentum</span>
              <span className="fw-semibold text-dark">58.4 (Healthy Zone)</span>
            </div>
            <div className="d-flex justify-content-between py-2">
              <span className="text-muted">Portfolio Concentration</span>
              <span className="fw-semibold text-primary">
                Within Safe 35% Limit
              </span>
            </div>
          </div>
        </div>

        {/* Right Side Explanation */}
        <div className="col-md-6 p-4">
          <h1 className="mb-3 fs-2">Explainable market insights</h1>
          <p className="text-muted">
            Every AI forecast breaks down technical indicators—such as 7-day vs.
            21-day moving averages and RSI-14 momentum—in plain language so you
            understand why a signal is generated.
          </p>

          <p className="mt-4 text-muted">
            Ready to test your first simulated trade and inspect your portfolio
            health score in real time?
          </p>
        </div>
      </div>
    </div>
  );
}

export default Education;
