import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";

import axios from "axios";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

// Reusable order modal for both BUY and SELL actions
function BuyActionWindow({ uid, mode = "BUY", defaultPrice = 0 }) {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(defaultPrice);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { closeBuyWindow, triggerOrdersRefresh } = useContext(GeneralContext);
  const isSell = mode === "SELL";

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const qty = Number(stockQuantity);
    const price = Number(stockPrice);

    if (!Number.isFinite(qty) || qty <= 0 || !Number.isFinite(price) || price < 0) {
      setError("Please enter a valid quantity (> 0) and price (>= 0).");
      return;
    }

    try {
      setError("");
      setIsSubmitting(true);
      await axios.post("http://localhost:3002/newOrder", {
        name: uid,
        qty,
        price,
        mode,
      });

      // Notify Orders and Holdings to re-fetch before closing the modal
      triggerOrdersRefresh();
      closeBuyWindow();
    } catch (err) {
      // Show backend validation error (e.g., insufficient holdings on SELL)
      setError(err.response?.data?.error || "Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelClick = (e) => {
    e.preventDefault();
    closeBuyWindow();
  };

  const estimatedValue = (
    (Number(stockQuantity) || 0) * (Number(stockPrice) || 0)
  ).toFixed(2);

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className={isSell ? "header sell-header" : "header"}>
        <h3>
          {isSell ? "Sell" : "Buy"} {uid} <span>NSE</span>
        </h3>
      </div>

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
        <span className={error ? "order-error" : ""}>
          {error ? error : `Estimated value ₹${estimatedValue}`}
        </span>
        <div>
          <Link
            to=""
            className={isSell ? "btn btn-orange" : "btn btn-blue"}
            onClick={handleOrderSubmit}
          >
            {isSubmitting ? "Placing..." : isSell ? "Sell" : "Buy"}
          </Link>
          <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BuyActionWindow;
