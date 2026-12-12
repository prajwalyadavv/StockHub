import React, { useState, useEffect } from "react";

import api from "../api";
import { FRONTEND_URL } from "../config";
import BuyActionWindow from "./BuyActionWindow";

// Shared context so Menu, Summary, WatchList, BuyActionWindow, Orders, and Holdings stay in sync
const GeneralContext = React.createContext({
  user: null,
  logout: () => {},
  openBuyWindow: (_uid, _price) => {},
  openSellWindow: (_uid, _price) => {},
  closeBuyWindow: () => {},
  ordersRefreshKey: 0,
  triggerOrdersRefresh: () => {},
});

export function GeneralContextProvider(props) {
  const [user, setUser] = useState(null);
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [orderMode, setOrderMode] = useState("BUY");
  const [defaultPrice, setDefaultPrice] = useState(0);
  // Incremented after each order so Orders & Holdings know to re-fetch
  const [ordersRefreshKey, setOrdersRefreshKey] = useState(0);

  // Check if a user is logged in via the JWT cookie when the dashboard loads
  useEffect(() => {
    let ignore = false;

    const checkSession = async () => {
      try {
        const { data } = await api.post("/");
        if (!ignore && data.status && data.user) {
          setUser(data.user);
        }
      } catch {
        // Keep user as null if backend is unreachable or session is absent
      }
    };

    checkSession();

    return () => {
      ignore = true;
    };
  }, []);

  // Clear the auth cookie on the backend and redirect to the frontend home page
  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } finally {
      setUser(null);
      window.location.href = `${FRONTEND_URL}/`;
    }
  };

  const openOrderWindow = (uid, mode, price = 0) => {
    setSelectedStockUID(uid);
    setOrderMode(mode);
    setDefaultPrice(price);
    setIsBuyWindowOpen(true);
  };

  const handleOpenBuyWindow = (uid, price = 0) => {
    openOrderWindow(uid, "BUY", price);
  };

  const handleOpenSellWindow = (uid, price = 0) => {
    openOrderWindow(uid, "SELL", price);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
  };

  const handleTriggerOrdersRefresh = () => {
    setOrdersRefreshKey((prev) => prev + 1);
  };

  return (
    <GeneralContext.Provider
      value={{
        user,
        logout: handleLogout,
        openBuyWindow: handleOpenBuyWindow,
        openSellWindow: handleOpenSellWindow,
        closeBuyWindow: handleCloseBuyWindow,
        ordersRefreshKey,
        triggerOrdersRefresh: handleTriggerOrdersRefresh,
      }}
    >
      {props.children}
      {/* Key resets popup state cleanly when switching stocks or BUY/SELL mode */}
      {isBuyWindowOpen && (
        <BuyActionWindow
          key={`${selectedStockUID}-${orderMode}`}
          uid={selectedStockUID}
          mode={orderMode}
          defaultPrice={defaultPrice}
        />
      )}
    </GeneralContext.Provider>
  );
}

export default GeneralContext;
