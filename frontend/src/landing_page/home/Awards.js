import React from "react";

function Awards() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        {/* Custom TradePulse Visual Card replacing Zerodha Trophy & Press Logos */}
        <div className="col-md-6 p-4">
          <div className="p-4 border rounded-4 shadow-sm bg-light">
            <div className="d-flex align-items-center mb-3">
              <div
                className="d-flex align-items-center justify-content-center rounded-3 bg-primary text-white me-3"
                style={{ width: "48px", height: "48px" }}
              >
                <i className="fa fa-microchip fs-4" aria-hidden="true"></i>
              </div>
              <div>
                <h5 className="mb-0 fw-bold text-dark">
                  TradePulse Core Engine
                </h5>
                <small className="text-muted">
                  MERN Stack + Python FastAPI Microservice
                </small>
              </div>
            </div>

            <div className="row g-3 mt-2">
              <div className="col-6">
                <div className="p-3 bg-white border rounded-3 h-100">
                  <i
                    className="fa fa-bolt text-primary mb-2 fs-5"
                    aria-hidden="true"
                  ></i>
                  <h6 className="fw-bold mb-1">Live NSE Feeds</h6>
                  <p className="text-muted small mb-0">
                    Real-time quotes &amp; ticker search via Yahoo Finance
                  </p>
                </div>
              </div>
              <div className="col-6">
                <div className="p-3 bg-white border rounded-3 h-100">
                  <i
                    className="fa fa-line-chart text-success mb-2 fs-5"
                    aria-hidden="true"
                  ></i>
                  <h6 className="fw-bold mb-1">ML Price Forecast</h6>
                  <p className="text-muted small mb-0">
                    Linear Regression, 7/21 SMA &amp; RSI-14 signals
                  </p>
                </div>
              </div>
              <div className="col-6">
                <div className="p-3 bg-white border rounded-3 h-100">
                  <i
                    className="fa fa-exchange text-warning mb-2 fs-5"
                    aria-hidden="true"
                  ></i>
                  <h6 className="fw-bold mb-1">FIFO Order Engine</h6>
                  <p className="text-muted small mb-0">
                    Simulated Buy/Sell lots with instant P&amp;L tracking
                  </p>
                </div>
              </div>
              <div className="col-6">
                <div className="p-3 bg-white border rounded-3 h-100">
                  <i
                    className="fa fa-shield text-danger mb-2 fs-5"
                    aria-hidden="true"
                  ></i>
                  <h6 className="fw-bold mb-1">Risk Diagnostics</h6>
                  <p className="text-muted small mb-0">
                    0–100 portfolio health &amp; concentration alerts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Feature List */}
        <div className="col-md-6 p-4 mt-2">
          <h1>AI-powered equity intelligence</h1>
          <p className="mb-4 mt-3 text-muted">
            TradePulse combines real-time NSE market feeds, zero-risk virtual
            order execution, and machine-learning diagnostics in one unified
            workspace:
          </p>
          <div className="row">
            <div className="col-6">
              <ul style={{ lineHeight: "2.1" }}>
                <li>
                  <p>Live NSE Watchlist &amp; Search</p>
                </li>
                <li>
                  <p>FIFO Simulated Buy &amp; Sell</p>
                </li>
                <li>
                  <p>Real-Time P&amp;L &amp; Holdings</p>
                </li>
              </ul>
            </div>
            <div className="col-6">
              <ul style={{ lineHeight: "2.1" }}>
                <li>
                  <p>ML Price Range Forecasts</p>
                </li>
                <li>
                  <p>RSI-14 &amp; SMA Trend Signals</p>
                </li>
                <li>
                  <p>Portfolio Risk Diagnostics</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Awards;
