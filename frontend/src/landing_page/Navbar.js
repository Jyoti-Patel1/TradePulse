import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const navLinkStyle = ({ isActive }) => ({
    color: isActive ? "#387ed1" : "#424242",
    fontWeight: isActive ? "600" : "400",
    borderBottom: isActive ? "2px solid #387ed1" : "2px solid transparent",
    paddingBottom: "4px",
  });

  return (
    <nav
      className="navbar navbar-expand-lg border-bottom"
      style={{ backgroundColor: "#FFF" }}
    >
      <div className="container p-2">
        <Link
          className="navbar-brand"
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            width: "fit-content",
          }}
        >
          <img
            src="/Media/images/logo.png"
            style={{ width: "120px", height: "auto", display: "block" }}
            alt="TradePulse Logo"
          />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-3">
            <li className="nav-item">
              <NavLink className="nav-link" to="/signup" style={navLinkStyle}>
                Signup
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about" style={navLinkStyle}>
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/pricing" style={navLinkStyle}>
                Pricing
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
