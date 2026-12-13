import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import api from "./api.js";

function HomePage() {
  const [apiStatus, setApiStatus] = useState("Checking API…");

  useEffect(() => {
    api
      .get("/health")
      .then(({ data }) => setApiStatus(data.data.status))
      .catch(() => setApiStatus("Unavailable"));
  }, []);

  return (
    <main className="container py-5">
      <p className="eyebrow mb-2">Farm management, connected</p>
      <h1 className="display-4 fw-bold">Welcome to Agritech</h1>
      <p className="lead text-secondary">
        A starting point for managing farms, crops, weather, and orders.
      </p>
      <section className="status-card mt-4 p-4" aria-live="polite">
        <h2 className="h5">API status</h2>
        <p className="mb-0">{apiStatus}</p>
      </section>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="container py-5">
      <h1 className="h2">Page not found</h1>
      <Link to="/">Return to Agritech</Link>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
