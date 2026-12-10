import React, { useState } from "react";

import BuyActionWindow from "./BuyActionWindow";

// Shared context so WatchList, BuyActionWindow, Orders, and Holdings stay in sync
const GeneralContext = React.createContext({
  openBuyWindow: (_uid, _price) => {},
  openSellWindow: (_uid, _price) => {},
  closeBuyWindow: () => {},
  ordersRefreshKey: 0,
  triggerOrdersRefresh: () => {},
});

export function GeneralContextProvider(props) {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [orderMode, setOrderMode] = useState("BUY");
  const [defaultPrice, setDefaultPrice] = useState(0);
  // Incremented after each order so Orders & Holdings know to re-fetch
  const [ordersRefreshKey, setOrdersRefreshKey] = useState(0);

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
