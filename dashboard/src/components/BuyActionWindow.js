import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [submitting, setSubmitting] = useState(false);

  const { closeBuyWindow, triggerRefresh } = useContext(GeneralContext);

  const handleBuyClick = async () => {
    const qty = Number(stockQuantity);
    const price = Number(stockPrice);

    if (!qty || qty <= 0 || !price || price <= 0) {
      alert("Please enter a valid quantity and price.");
      return;
    }

    setSubmitting(true);
    try {
      const token = localStorage.getItem("tp_token");
      await axios.post(
        "http://localhost:3002/newOrder",
        {
          name: uid,
          qty,
          price,
          mode: "BUY",
        },
        token ? { headers: { Authorization: `Bearer ${token}` } } : {},
      );
      if (triggerRefresh) triggerRefresh();
      closeBuyWindow();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Order could not be placed. Please check your available funds.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelClick = () => {
    closeBuyWindow();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>
          Margin required ₹
          {(Number(stockQuantity) * Number(stockPrice)).toFixed(2)}
        </span>
        <div>
          <Link
            className="btn btn-blue"
            onClick={submitting ? undefined : handleBuyClick}
          >
            {submitting ? "Placing..." : "Buy"}
          </Link>
          <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
