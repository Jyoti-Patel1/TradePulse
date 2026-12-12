import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isLogin
        ? "http://localhost:3002/auth/login"
        : "http://localhost:3002/auth/signup";
      const payload = isLogin ? { email, password } : { name, email, password };

      const res = await axios.post(endpoint, payload);
      const { token, user } = res.data;

      // Cross-port handoff from localhost:3000 to localhost:3001
      window.location.href = `http://localhost:3001/?token=${encodeURIComponent(
        token,
      )}&name=${encodeURIComponent(user.name)}&userId=${encodeURIComponent(user.id)}`;
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Authentication failed. Check server connection.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row text-center mb-4">
        <h1 className="fw-bold">Open a TradePulse Account</h1>
        <p className="text-muted fs-5">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-sm border-0 p-4">
            <h4 className="mb-3 fw-semibold">
              {isLogin ? "Log in to TradePulse" : "Create your free account"}
            </h4>

            {error && (
              <div className="alert alert-danger py-2" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 py-2 fs-6"
                disabled={loading}
              >
                {loading
                  ? "Connecting..."
                  : isLogin
                    ? "Log In & Launch Dashboard"
                    : "Sign Up & Launch Dashboard"}
              </button>
            </form>

            <div className="text-center mt-3">
              <button
                type="button"
                className="btn btn-link text-decoration-none"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                }}
              >
                {isLogin
                  ? "New to TradePulse? Create an account"
                  : "Already have an account? Log in here"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
