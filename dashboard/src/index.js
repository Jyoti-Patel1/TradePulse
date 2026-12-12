import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import Home from "./components/Home";

import axios from "axios";

// Capture auth handoff from localhost:3000 on login/signup redirect
const params = new URLSearchParams(window.location.search);
const urlToken = params.get("token");
const urlName = params.get("name");
const urlUserId = params.get("userId");

if (urlToken) {
  localStorage.setItem("tp_token", urlToken);
  if (urlName) localStorage.setItem("tp_name", urlName);
  if (urlUserId) localStorage.setItem("tp_userId", urlUserId);
  window.history.replaceState({}, document.title, window.location.pathname);
}

// Redirect unauthenticated users back to Signup/Login page
if (!localStorage.getItem("tp_token")) {
  window.location.href = "http://localhost:3000/signup";
}

// Attach JWT token to every axios request automatically
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("tp_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
