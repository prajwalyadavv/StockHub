import { useState, useEffect, useContext } from "react";

import api from "../api";
import GeneralContext from "./GeneralContext";
import LoginPrompt from "./LoginPrompt";

function Positions() {
  const [allPositions, setAllPositions] = useState([]);
  const { user, isAuthChecked } = useContext(GeneralContext);

  useEffect(() => {
    if (!isAuthChecked || !user) return;

    let ignore = false;

    api.get("/allPositions").then((res) => {
      if (!ignore) {
        setAllPositions(res.data);
      }
    });

    return () => {
      ignore = true;
    };
  }, [isAuthChecked, user]);

  if (!isAuthChecked) {
    return <p>Checking session...</p>;
  }

  if (!user) {
    return (
      <LoginPrompt
        title="Login to view your Positions"
        message="Sign in or create an account to view active positions and start trading."
      />
    );
  }


  return (
    <>
      <h3 className="title">Positions ({allPositions.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Chg.</th>
          </tr>

          {allPositions.map((stock, index) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stock.product}</td>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td className={profClass}>
                  {(curValue - stock.avg * stock.qty).toFixed(2)}
                </td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}

        </table>
      </div>
    </>
  );
}

export default Positions;
