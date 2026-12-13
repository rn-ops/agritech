import { useEffect, useState } from "react";
import api from "../api.js";

function message(error) {
  return error.response?.data?.error?.message || "Unable to load administration data.";
}

export default function AdminPanel({ user }) {
  const [summary, setSummary] = useState(null);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function refresh() {
    const [reportResponse, userResponse, orderResponse] = await Promise.all([
      api.get("/admin/reports"),
      api.get("/admin/users"),
      api.get("/admin/orders"),
    ]);
    setSummary(reportResponse.data.data.summary);
    setUsers(userResponse.data.data.users);
    setOrders(orderResponse.data.data.orders);
  }

  useEffect(() => {
    refresh().catch((requestError) => setError(message(requestError)));
  }, []);

  async function changeRole(target, role) {
    setError("");
    setNotice("");
    try {
      await api.patch(`/admin/users/${target._id}/role`, { role });
      setNotice(`Updated access for ${target.email}.`);
      await refresh();
    } catch (requestError) {
      setError(message(requestError));
    }
  }

  async function changeOrderStatus(order, status) {
    setError("");
    setNotice("");
    try {
      await api.patch(`/admin/orders/${order._id}/status`, { status });
      setNotice(`Updated order ${order._id.slice(-8).toUpperCase()}.`);
      await refresh();
    } catch (requestError) {
      setError(message(requestError));
    }
  }

  return (
    <section>
      <p className="eyebrow mb-1">Platform overview</p>
      <h2 className="h4 mb-3">Administration</h2>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {notice && <div className="alert alert-success" role="status">{notice}</div>}
      {summary && (
        <div className="row g-3 mb-4">
          {Object.entries(summary).map(([label, count]) => (
            <div className="col-6 col-lg" key={label}>
              <div className="panel-card p-3">
                <div className="small text-secondary text-capitalize">{label}</div>
                <div className="h3 mb-0">{count}</div>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="row g-4">
        <div className="col-xl-6">
          <div className="panel-card p-4">
            <h3 className="h5">Users</h3>
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
                <tbody>
                  {users.map((target) => (
                    <tr key={target._id}>
                      <td>{target.name}</td>
                      <td>{target.email}</td>
                      <td>
                        <select
                          aria-label={`Role for ${target.email}`}
                          className="form-select form-select-sm"
                          disabled={target._id === user.id}
                          onChange={(event) => changeRole(target, event.target.value)}
                          value={target.role}
                        >
                          <option value="farmer">Farmer</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr><td className="text-secondary" colSpan="3">No users found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="col-xl-6">
          <div className="panel-card p-4">
            <h3 className="h5">Recent orders</h3>
            <div className="d-grid gap-3">
              {orders.slice(0, 8).map((order) => (
                <div className="admin-order-row" key={order._id}>
                  <div>
                    <div className="fw-semibold">{order.user?.name || "Account unavailable"}</div>
                    <div className="small text-secondary">
                      ${order.totalAmount.toFixed(2)} · {order.status}
                    </div>
                  </div>
                  <select
                    aria-label={`Status for order ${order._id.slice(-8)}`}
                    className="form-select form-select-sm order-status-select"
                    disabled={order.status === "completed"}
                    onChange={(event) => changeOrderStatus(order, event.target.value)}
                    value={order.status}
                  >
                    {(order.status === "placed"
                      ? ["placed", "processing"]
                      : order.status === "processing"
                        ? ["processing", "completed"]
                        : ["completed"]
                    ).map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              ))}
              {orders.length === 0 && <p className="text-secondary mb-0">No orders yet.</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
