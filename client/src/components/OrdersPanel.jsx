import { useEffect, useState } from "react";
import api from "../api.js";

function message(error) {
  return error.response?.data?.error?.message || "Unable to load orders.";
}

export default function OrdersPanel() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/orders")
      .then(({ data }) => setOrders(data.data.orders))
      .catch((requestError) => setError(message(requestError)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <p className="eyebrow mb-1">Order history</p>
      <h2 className="h4 mb-3">My orders</h2>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {loading && <p className="text-secondary">Loading orders…</p>}
      {!loading && !error && orders.length === 0 && (
        <div className="panel-card p-4 text-secondary">
          You have no orders yet. Browse the supplies catalogue to place your first order.
        </div>
      )}
      <div className="d-grid gap-3">
        {orders.map((order) => (
          <article className="panel-card p-4" key={order._id}>
            <div className="d-flex flex-wrap justify-content-between gap-2">
              <div>
                <h3 className="h6 mb-1">Order {order._id.slice(-8).toUpperCase()}</h3>
                <div className="small text-secondary">
                  {new Date(order.createdAt).toLocaleString()}
                </div>
              </div>
              <div className="text-end">
                <span className="status-pill">{order.status}</span>
                <div className="fw-semibold mt-2">${order.totalAmount.toFixed(2)}</div>
              </div>
            </div>
            <ul className="order-items mb-0 mt-3">
              {order.items.map((item) => (
                <li key={item._id}>
                  {item.productName} × {item.quantity} · ${item.unitPrice.toFixed(2)} each
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
