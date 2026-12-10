import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import GeneralContext from "./GeneralContext";

function Orders() {
  const [allOrders, setAllOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const { ordersRefreshKey } = useContext(GeneralContext);

  useEffect(() => {
    let ignore = false;

    const fetchOrders = async () => {
      try {
        setError("");
        const res = await axios.get("http://localhost:3002/allOrders");
        if (!ignore) {
          setAllOrders(res.data);
        }
      } catch {
        if (!ignore) {
          setError("Unable to load orders right now.");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchOrders();

    return () => {
      ignore = true;
    };
  }, [ordersRefreshKey]);

  if (isLoading && allOrders.length === 0) {
    return (
      <div className="orders">
        <p>Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders">
        <p>{error}</p>
      </div>
    );
  }

  if (allOrders.length === 0) {
    return (
      <div className="orders">
        <div className="no-orders">
          <p>You haven't placed any orders today</p>

          <Link to={"/"} className="btn">
            Get started
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="orders">
      <h3 className="title">Orders ({allOrders.length})</h3>

      <div className="order-table orders-list">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Type</th>
              <th>Qty.</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {allOrders.map((order, index) => {
              const qty = Number(order.qty) || 0;
              const price = Number(order.price) || 0;
              const total = qty * price;
              const mode = (order.mode || "BUY").toUpperCase();
              const modeClass = mode === "SELL" ? "sell-mode" : "buy-mode";

              return (
                <tr key={order._id || index}>
                  <td>{order.name}</td>
                  <td>
                    <span className={`order-mode ${modeClass}`}>{mode}</span>
                  </td>
                  <td>{qty}</td>
                  <td>{price.toFixed(2)}</td>
                  <td>{total.toFixed(2)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
