import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-bottom text-center">
        <h1>Transparent Plans</h1>
        <h3 className="text-muted mt-3 fs-5">
          Zero hidden fees. Practice with virtual capital and unlock AI
          insights.
        </h3>
      </div>

      <div className="row p-5 mt-4 text-center g-4">
        {/* Plan 1 */}
        <div className="col-md-4">
          <div className="p-4 border rounded-3 h-100 shadow-sm bg-white">
            <span className="badge bg-light text-primary border mb-3 px-3 py-2">
              STARTER
            </span>
            <h2 className="fw-bold display-5 my-2">₹0</h2>
            <p className="text-muted small mb-4">Forever Free</p>
            <h4 className="fs-4 mb-3">Virtual Paper Trading</h4>
            <p className="text-muted mb-0">
              Practice buying and selling live NSE stocks with simulated funds,
              FIFO sell validation, and zero real-money risk.
            </p>
          </div>
        </div>

        {/* Plan 2 */}
        <div className="col-md-4">
          <div className="p-4 border border-primary rounded-3 h-100 shadow-sm bg-white">
            <span className="badge bg-primary mb-3 px-3 py-2">
              AI INTELLIGENCE
            </span>
            <h2 className="fw-bold display-5 my-2">Free</h2>
            <p className="text-muted small mb-4">Included with Account</p>
            <h4 className="fs-4 mb-3">AI Forecasts &amp; Signals</h4>
            <p className="text-muted mb-0">
              Access next-session price range predictions, RSI-14 momentum
              scores, and automated Buy/Sell/Hold signals on your watchlist.
            </p>
          </div>
        </div>

        {/* Plan 3 */}
        <div className="col-md-4">
          <div className="p-4 border rounded-3 h-100 shadow-sm bg-white">
            <span className="badge bg-light text-success border mb-3 px-3 py-2">
              PORTFOLIO DIAGNOSTICS
            </span>
            <h2 className="fw-bold display-5 my-2">₹0</h2>
            <p className="text-muted small mb-4">Real-Time Risk Audits</p>
            <h4 className="fs-4 mb-3">Portfolio Health Score</h4>
            <p className="text-muted mb-0">
              Automated single-stock concentration checks, diversification
              alerts, and live P&amp;L tracking across all your holdings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
