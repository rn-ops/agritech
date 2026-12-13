import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";
import AdminPanel from "../components/AdminPanel.jsx";
import FarmsPanel from "../components/FarmsPanel.jsx";
import OrdersPanel from "../components/OrdersPanel.jsx";
import ProductsPanel from "../components/ProductsPanel.jsx";
import WeatherPanel from "../components/WeatherPanel.jsx";

const farmerTabs = [
  ["farms", "Farms & crops"],
  ["products", "Supplies"],
  ["orders", "My orders"],
  ["weather", "Weather"],
];

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState(user.role === "admin" ? "admin" : "farms");
  const tabs =
    user.role === "admin"
      ? [...farmerTabs, ["admin", "Administration"]]
      : farmerTabs;

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container py-3 d-flex align-items-center justify-content-between gap-3">
          <Link className="brand-link" to="/">
            Agritech
          </Link>
          <div className="d-flex align-items-center gap-3">
            <span className="small text-secondary d-none d-sm-inline">
              {user.name} <span className="role-pill">{user.role}</span>
            </span>
            <button className="btn btn-outline-secondary btn-sm" onClick={logout} type="button">
              Sign out
            </button>
          </div>
        </div>
      </header>
      <main className="container py-4 py-lg-5">
        <div className="mb-4">
          <p className="eyebrow mb-1">Your workspace</p>
          <h1 className="h2 mb-0">Good to see you, {user.name.split(" ")[0]}</h1>
        </div>
        <nav aria-label="Dashboard sections" className="dashboard-tabs mb-4">
          {tabs.map(([id, label]) => (
            <button
              aria-current={activeTab === id ? "page" : undefined}
              className={`dashboard-tab${activeTab === id ? " active" : ""}`}
              key={id}
              onClick={() => setActiveTab(id)}
              type="button"
            >
              {label}
            </button>
          ))}
        </nav>
        {activeTab === "farms" && <FarmsPanel />}
        {activeTab === "products" && <ProductsPanel isAdmin={user.role === "admin"} />}
        {activeTab === "orders" && <OrdersPanel />}
        {activeTab === "weather" && <WeatherPanel />}
        {activeTab === "admin" && user.role === "admin" && <AdminPanel user={user} />}
      </main>
    </div>
  );
}
