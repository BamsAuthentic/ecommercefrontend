import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { FaBaby, FaCheckCircle } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import axiosClient from "../api/axiosClient";
import "./Auth.css";

function ResetPassword() {
  const { t } = useTranslation();
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [mismatch, setMismatch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMismatch(false);

    if (password !== confirm) {
      setMismatch(true);
      return;
    }

    setLoading(true);
    try {
      await axiosClient.put(`/auth/reset-password/${token}`, { password });
      setSuccess(true);
      setTimeout(() => navigate("/connexion"), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <FaCheckCircle style={{ fontSize: "3rem", color: "var(--color-success, #16a34a)", marginBottom: 16 }} />
          <h1>{t("auth.resetSuccess")}</h1>
          <p className="auth-subtitle">{t("auth.resetSuccessText")}</p>
          <Link to="/connexion" className="btn btn-primary" style={{ display: "inline-block", marginTop: 16 }}>
            {t("auth.login")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-icon">
          <FaBaby />
        </div>
        <h1>{t("auth.resetTitle")}</h1>
        <p className="auth-subtitle">{t("auth.resetSubtitle")}</p>

        {error && <p className="auth-error">{error}</p>}
        {mismatch && <p className="auth-error">{t("auth.passwordMismatch")}</p>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="password">{t("auth.newPassword")}</label>
            <input
              id="password"
              type="password"
              name="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => { setPassword(e.target.value); if (error) setError(null); }}
              placeholder="••••••••"
            />
          </div>

          <div className="field">
            <label htmlFor="confirm">{t("auth.confirmNewPassword")}</label>
            <input
              id="confirm"
              type="password"
              name="confirm"
              required
              minLength={6}
              value={confirm}
              onChange={(e) => { setConfirm(e.target.value); if (mismatch) setMismatch(false); }}
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "..." : t("auth.resetButton")}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
