import { Link, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return <main className="container py-5">Restoring your session…</main>;
  }
  return user ? children : <Navigate to="/login" replace />;
}

function HomePage() {
  const { user } = useAuth();
  return (
    <main className="landing-page">
      <div className="container py-5">
        <div className="row align-items-center g-5 py-lg-5">
          <div className="col-lg-7">
            <p className="eyebrow mb-3">Tools for a growing season</p>
            <h1 className="display-3 fw-bold">Your farm, in good hands.</h1>
            <p className="lead text-secondary mt-3">
              Keep farm records, follow your crops, check the weather, and order
              the supplies you need — all in one place.
            </p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <Link className="btn btn-success btn-lg" to={user ? "/dashboard" : "/register"}>
                {user ? "Open dashboard" : "Create a farmer account"}
              </Link>
              {!user && (
                <Link className="btn btn-outline-success btn-lg" to="/login">
                  Sign in
                </Link>
              )}
            </div>
          </div>
          <div className="col-lg-5">
            <div className="landing-card p-4 p-md-5">
              <p className="eyebrow">Agritech MVP</p>
              <h2 className="h3">Plan. Grow. Keep track.</h2>
              <ul className="mb-0 mt-3">
                <li>Manage farms and crop stages</li>
                <li>Browse supplies and place orders</li>
                <li>Check current weather by city or location</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<main className="container py-5">Page not found.</main>} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
