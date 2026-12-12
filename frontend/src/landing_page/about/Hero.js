import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          We are reimagining retail investing with AI-driven market
          intelligence.
          <br />
          Built for clarity, zero-risk practice, and smarter decisions.
        </h1>
      </div>

      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.1em" }}
      >
        <div className="col-6 p-5">
          <p>
            We launched <strong>TradePulse</strong> with a clear mission: to
            remove the guesswork and complexity that beginner and retail traders
            face in Indian equity markets.
          </p>
          <p>
            Instead of static charts and overwhelming terminals, TradePulse
            combines real-time NSE market data, a zero-risk simulated order
            engine, and machine-learning diagnostics in one unified workspace.
          </p>
          <p>
            Whether you are testing your first equity strategy or monitoring
            portfolio concentration, our platform helps you practice before
            committing real capital.
          </p>
        </div>
        <div className="col-6 p-5">
          <p>
            Alongside simulated trading, we focus on transparent, explainable
            market education—breaking down technical indicators like RSI, moving
            averages, and volatility ranges in plain language.
          </p>
          <p>
            <strong>TradePulse AI Labs</strong>, our quantitative research
            engine, powers real-time price forecasting and portfolio health
            scoring to help users spot single-stock concentration risks early.
          </p>
          <p>
            Explore our live trading terminal, test simulated orders, and see
            how AI-assisted insights can elevate your market discipline.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
