import { useState, useEffect, useContext } from "react";

import api from "../api";
import GeneralContext from "./GeneralContext";
import LoginPrompt from "./LoginPrompt";
import { VerticalGraph } from "./VerticalGraph";

function Holdings() {
  const [allHoldings, setAllHoldings] = useState([]);
  const { user, isAuthChecked, ordersRefreshKey } = useContext(GeneralContext);

  // Re-fetch holdings for authenticated users whenever a BUY/SELL order completes
  useEffect(() => {
    if (!isAuthChecked || !user) return;

    let ignore = false;

    api.get("/allHoldings").then((res) => {
      if (!ignore) {
        setAllHoldings(res.data);
      }
    });

    return () => {
      ignore = true;
    };
  }, [isAuthChecked, user, ordersRefreshKey]);

  // Calculate portfolio summary totals dynamically from fetched holdings
  const totalInvestment = allHoldings.reduce(
    (sum, stock) => sum + (Number(stock.avg) || 0) * (Number(stock.qty) || 0),
    0
  );
  const currentValue = allHoldings.reduce(
    (sum, stock) => sum + (Number(stock.price) || 0) * (Number(stock.qty) || 0),
    0
  );
  const totalPnL = currentValue - totalInvestment;
  const pnlPercent = totalInvestment > 0 ? (totalPnL / totalInvestment) * 100 : 0;

  if (!isAuthChecked) {
    return <p>Checking session...</p>;
  }

  if (!user) {
    return (
      <LoginPrompt
        title="Login to view your Holdings"
        message="Sign in or create an account to view your portfolio holdings and start trading."
      />
    );
  }




  // const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July']
  const labels = allHoldings.map((subArr) => subArr["name"])


  const data = {
    labels,
    datasets: [
      {
        label: 'Stock Price',
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: 'rgba(255, 99, 132, 0.5)'
      }
    ]
  }

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {allHoldings.map((stock, index) => {
              const qty = Number(stock.qty) || 0;
              const avg = Number(stock.avg) || 0;
              const price = Number(stock.price) || 0;
              const curValue = price * qty;
              const isProfit = curValue - avg * qty >= 0.0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={stock._id || index}>
                  <td>{stock.name}</td>
                  <td>{qty}</td>
                  <td>{avg.toFixed(2)}</td>
                  <td>{price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>
                  <td className={profClass}>
                    {(curValue - avg * qty).toFixed(2)}
                  </td>
                  <td className={profClass}>{stock.net || "+0.00%"}</td>
                  <td className={dayClass}>{stock.day || "+0.00%"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>{totalInvestment.toFixed(2)}</h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>{currentValue.toFixed(2)}</h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={totalPnL >= 0 ? "profit" : "loss"}>
            {totalPnL.toFixed(2)} ({pnlPercent >= 0 ? "+" : ""}
            {pnlPercent.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
}

export default Holdings;
