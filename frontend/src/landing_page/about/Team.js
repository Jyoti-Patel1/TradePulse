import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center">Creator</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.1em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="Media/images/logo.png"
            alt="TradePulse Creator"
            style={{
              width: "230px",
              height: "265px",
              objectFit: "contain",
              backgroundColor: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "50%",
              padding: "20px",
            }}
          />
          <h4 className="mt-4">Jyoti Patel</h4>
          <h6>Founder & Full-Stack Developer, TradePulse</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            Jyoti designed and engineered <strong>TradePulse</strong> to bridge
            the gap between traditional stock terminals and modern AI analytics.
          </p>
          <p>
            Built on a MERN + Python FastAPI microservice architecture, the
            platform integrates live NSE market feeds, FIFO order tracking, and
            automated risk diagnostics.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
