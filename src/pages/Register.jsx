import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBaby, FaEye, FaEyeSlash } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register, loading, error, clearError } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [mismatch, setMismatch] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    if (error) clearError();
    setMismatch(false);
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setMismatch(true);
      return;
    }
    const success = await register(form.name, form.email, form.password);
    if (success) {
      navigate("/");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-icon">
          <FaBaby />
        </div>
        <h1>{t("auth.registerTitle")}</h1>
        <p className="auth-subtitle">{t("auth.registerSubtitle")}</p>

        {mismatch && <p className="auth-error">{t("auth.passwordMismatch")}</p>}
        {error && <p className="auth-error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">{t("auth.fullName")}</label>
            <input
              id="name"
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder={t("auth.fullNamePlaceholder")}
            />
          </div>

          <div className="field">
            <label htmlFor="email">{t("auth.email")}</label>
            <input
              id="email"
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder={t("auth.emailPlaceholder")}
            />
          </div>

          <div className="field">
            <label htmlFor="password">{t("auth.password")}</label>
            <div className="password-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? t("auth.hidePassword") : t("auth.showPassword")}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div className="field">
            <label htmlFor="confirm">{t("auth.confirmPassword")}</label>
            <div className="password-wrapper">
              <input
                id="confirm"
                type={showConfirm ? "text" : "password"}
                name="confirm"
                required
                value={form.confirm}
                onChange={handleChange}
                placeholder="••••••••"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-label={showConfirm ? t("auth.hidePassword") : t("auth.showPassword")}
              >
                {showConfirm ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "..." : t("auth.registerButton")}
          </button>
        </form>

        <p className="auth-footer">
          {t("auth.hasAccount")} <Link to="/connexion">{t("auth.login")}</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
