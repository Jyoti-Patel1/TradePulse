import React from "react";

function Stats() {
  const modules = [
    {
      icon: "fa-desktop",
      color: "text-primary",
      title: "TradePulse Terminal",
      desc: "Live NSE watchlist, instant Buy/Sell modals, and interactive Doughnut & Bar charts.",
    },
    {
      icon: "fa-cogs",
      color: "text-success",
      title: "AI Reports Hub",
      desc: "Next-session High/Low price range predictions and automated BUY/SELL/HOLD signals.",
    },
    {
      icon: "fa-heartbeat",
      color: "text-danger",
      title: "Portfolio Health Scorer",
      desc: "Evaluates live MongoDB holdings to flag single-stock over-concentration (>35%).",
    },
    {
      icon: "fa-list-alt",
      color: "text-warning",
      title: "FIFO Order Ledger",
      desc: "User-isolated order history and delivery holdings backed by JWT authentication.",
    },
  ];

  return (
    <div className="container p-3">
      <div className="row p-5 align-items-center">
        <div className="col-md-6 p-4">
          <h1 className="fs-2 mb-5">Trade with clarity and confidence</h1>

          <h2 className="fs-4">Zero-risk virtual practice</h2>
          <p className="text-muted mb-4">
            Test equity strategies on live NSE stock prices without risking real
            capital. Every simulated order updates your personal ledger
            instantly.
          </p>

          <h2 className="fs-4">No clutter or gimmicks</h2>
          <p className="text-muted mb-4">
            A clean, distraction-free trading terminal with live watchlists,
            interactive charts, and instant order validation.
          </p>

          <h2 className="fs-4">The TradePulse AI engine</h2>
          <p className="text-muted mb-4">
            Powered by a Python FastAPI and scikit-learn microservice that
            computes price forecasts, moving averages, and RSI momentum on
            demand.
          </p>

          <h2 className="fs-4">Smarter portfolio discipline</h2>
          <p className="text-muted">
            Automated concentration alerts and health scoring help you spot
            single-stock over-exposure before it hurts your portfolio.
          </p>
        </div>

        {/* Custom TradePulse Ecosystem Cards */}
        <div className="col-md-6 p-4">
          <div className="d-flex flex-column gap-3">
            {modules.map((item, idx) => (
              <div
                key={idx}
                className="p-3 border rounded-3 shadow-sm bg-white d-flex align-items-start"
              >
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle bg-light border me-3 flex-shrink-0"
                  style={{ width: "46px", height: "46px" }}
                >
                  <i
                    className={`fa ${item.icon} ${item.color} fs-5`}
                    aria-hidden="true"
                  ></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-1 text-dark">{item.title}</h6>
                  <p className="text-muted small mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
