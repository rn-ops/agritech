import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  function update(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (isRegister) {
        await register(values);
      } else {
        await login({ email: values.email, password: values.password });
      }
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(
        requestError.response?.data?.error?.message ||
          "Unable to connect. Check the API and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page d-flex align-items-center py-5">
      <div className="container">
        <div className="auth-card mx-auto p-4 p-md-5">
          <Link className="brand-link" to="/">
            Agritech
          </Link>
          <h1 className="h2 mt-4">{isRegister ? "Create your account" : "Welcome back"}</h1>
          <p className="text-secondary">
            {isRegister ? "Sign up as a farmer to get started." : "Sign in to your farm dashboard."}
          </p>
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          <form onSubmit={submit}>
            {isRegister && (
              <div className="mb-3">
                <label className="form-label" htmlFor="name">
                  Full name
                </label>
                <input
                  autoComplete="name"
                  className="form-control"
                  id="name"
                  maxLength="80"
                  minLength="2"
                  name="name"
                  onChange={update}
                  required
                  value={values.name}
                />
              </div>
            )}
            <div className="mb-3">
              <label className="form-label" htmlFor="email">
                Email
              </label>
              <input
                autoComplete="email"
                className="form-control"
                id="email"
                name="email"
                onChange={update}
                required
                type="email"
                value={values.email}
              />
            </div>
            <div className="mb-4">
              <label className="form-label" htmlFor="password">
                Password
              </label>
              <input
                autoComplete={isRegister ? "new-password" : "current-password"}
                className="form-control"
                id="password"
                minLength="8"
                name="password"
                onChange={update}
                required
                type="password"
                value={values.password}
              />
              {isRegister && <div className="form-text">Use at least 8 characters.</div>}
            </div>
            <button className="btn btn-success w-100" disabled={submitting} type="submit">
              {submitting ? "Please wait…" : isRegister ? "Create account" : "Sign in"}
            </button>
          </form>
          <p className="mb-0 mt-4 text-secondary">
            {isRegister ? "Already registered?" : "New to Agritech?"}{" "}
            <Link to={isRegister ? "/login" : "/register"}>
              {isRegister ? "Sign in" : "Create an account"}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
