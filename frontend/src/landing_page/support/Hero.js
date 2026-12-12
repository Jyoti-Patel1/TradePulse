import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-5" id="supportWrapper">
        <h4>TradePulse Support Portal</h4>
        <Link to="/signup">Open Trading Dashboard</Link>
      </div>
      <div className="row p-5 m-3">
        <div className="col-6 p-3">
          <h1 className="fs-3">
            Search for a topic or browse guides to get started with TradePulse
          </h1>
          <input
            placeholder="Eg. how do I place a simulated buy order, how does AI forecast work..."
            className="form-control my-3 p-3"
          />
          <div className="d-flex gap-3 flex-wrap">
            <Link to="/signup">Create Account</Link>
            <Link to="/product">Explore AI Features</Link>
            <Link to="/pricing">View Plans</Link>
          </div>
        </div>
        <div className="col-6 p-3">
          <h1 className="fs-3">Quick Guides</h1>
          <ol style={{ lineHeight: "2" }}>
            <li>
              <Link to="/signup">
                How to search NSE stocks and add them to your watchlist
              </Link>
            </li>
            <li>
              <Link to="/signup">
                Understanding FIFO sell validation and live P&L tracking
              </Link>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
