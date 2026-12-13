import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Icon from "../components/Icons.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { validateLogin, validateSignup } from "../utils/validate.js";
import "../auth.css";

const emptyForm = { name: "", email: "", password: "", confirm: "", role: "viewer" };

export default function Login() {
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();
  const toast = useToast();

  const [mode, setMode] = useState(params.get("mode") === "signup" ? "signup" : "signin");
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function change(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function switchMode(next) {
    setMode(next);
    setErrors({});
    setFormError("");
  }

  function fillDemo(email, password) {
    setForm({ ...emptyForm, email, password });
    setErrors({});
    setFormError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = mode === "signin" ? validateLogin(form) : validateSignup(form);
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length > 0) return;

    const result = mode === "signin" ? signIn(form.email, form.password) : signUp(form);
    if (!result.ok) {
      setFormError(result.error);
      return;
    }
    toast(mode === "signin" ? `Welcome back, ${result.user.name}` : `Account created for ${result.user.name}`);
    navigate(location.state?.from || "/overview", { replace: true });
  }

  return (
    <div className="auth">
      <section className="auth__side">
        <Link to="/" className="auth__brand">
          <span className="orbit-dot"></span>Orbit Analytics
        </Link>
        <div className="auth__pitch">
          <p className="eyebrow">Smart campus administration</p>
          <h1>Everything on campus, in one orbit.</h1>
          <p>Students, events and approvals with live charts. Sign in to open the dashboard.</p>
        </div>
        <div className="auth__rings" aria-hidden="true">
          <span className="orbital__ring orbital__ring--1"><i></i></span>
          <span className="orbital__ring orbital__ring--2"><i></i></span>
          <span className="orbital__ring orbital__ring--3"><i></i></span>
        </div>
        <small className="auth__note">Frontend demo: accounts are saved in this browser only, not a real security system.</small>
      </section>

      <section className="auth__panel">
        <form className="auth__card" onSubmit={handleSubmit} noValidate>
          <div className="auth__switch">
            <button type="button" className={mode === "signin" ? "on" : ""} onClick={() => switchMode("signin")}>
              Sign in
            </button>
            <button type="button" className={mode === "signup" ? "on" : ""} onClick={() => switchMode("signup")}>
              Create account
            </button>
          </div>

          <h2>{mode === "signin" ? "Welcome back" : "Join Orbit"}</h2>
          <p className="auth__sub">
            {mode === "signin" ? "Use your email and password to continue." : "Make an account to explore the dashboard."}
          </p>

          {formError && <p className="auth__error">{formError}</p>}

          {mode === "signup" && (
            <label>
              Full name
              <span className="auth__field">
                <Icon name="user" size={17} />
                <input value={form.name} onChange={(e) => change("name", e.target.value)} placeholder="Your name" />
              </span>
              {errors.name && <span className="field-error">{errors.name}</span>}
            </label>
          )}

          <label>
            Email
            <span className="auth__field">
              <Icon name="mail" size={17} />
              <input
                type="email"
                value={form.email}
                onChange={(e) => change("email", e.target.value)}
                placeholder="you@college.edu"
                autoComplete="email"
              />
            </span>
            {errors.email && <span className="field-error">{errors.email}</span>}
          </label>

          <label>
            Password
            <span className="auth__field">
              <Icon name="lock" size={17} />
              <input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) => change("password", e.target.value)}
                placeholder="Password"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
              />
              <button type="button" className="auth__eye" onClick={() => setShowPassword((s) => !s)} aria-label="Show password">
                <Icon name="eye" size={17} />
              </button>
            </span>
            {errors.password && <span className="field-error">{errors.password}</span>}
          </label>

          {mode === "signup" && (
            <>
              <label>
                Confirm password
                <span className="auth__field">
                  <Icon name="lock" size={17} />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.confirm}
                    onChange={(e) => change("confirm", e.target.value)}
                    placeholder="Repeat password"
                  />
                </span>
                {errors.confirm && <span className="field-error">{errors.confirm}</span>}
              </label>

              <label>
                Role (demo)
                <span className="auth__field">
                  <select value={form.role} onChange={(e) => change("role", e.target.value)}>
                    <option value="viewer">Viewer - can look, cannot edit</option>
                    <option value="admin">Admin - full access</option>
                  </select>
                </span>
              </label>
            </>
          )}

          <button type="submit" className="btn btn--primary btn--lg auth__submit">
            {mode === "signin" ? "Sign in" : "Create account"} <Icon name="arrow" size={17} />
          </button>

          {mode === "signin" && (
            <div className="auth__demo">
              <span>Try a demo account</span>
              <div>
                <button type="button" className="chip" onClick={() => fillDemo("admin@orbit.com", "admin123")}>
                  Admin demo
                </button>
                <button type="button" className="chip" onClick={() => fillDemo("viewer@orbit.com", "viewer123")}>
                  Viewer demo
                </button>
              </div>
            </div>
          )}

          <Link to="/" className="auth__back">Back to home page</Link>
        </form>
      </section>
    </div>
  );
}
