import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container border-bottom mb-5">
      <div className="text-center mt-5 p-3">
        <h1>TradePulse Ecosystem</h1>
        <h3 className="text-muted mt-3 fs-4">
          Fast, intelligent, and intuitive tools for modern equity analysis
        </h3>
        <p className="mt-3 mb-5">
          Ready to test strategies?{" "}
          <Link to="/signup" style={{ textDecoration: "none" }}>
            Launch the Trading Terminal{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Hero;
