import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBaby, FaArrowLeft, FaEnvelope } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import axiosClient from "../api/axiosClient";
import "./Auth.css";

function ForgotPassword() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await axiosClient.post("/auth/forgot-password", { email });
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.message || "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-icon">
          <FaBaby />
        </div>
        <h1>{t("auth.forgotTitle")}</h1>
        <p className="auth-subtitle">{t("auth.forgotSubtitle")}</p>

        {error && <p className="auth-error">{error}</p>}

        {sent ? (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <FaEnvelope style={{ fontSize: "2.5rem", color: "var(--color-primary)", marginBottom: 16 }} />
            <p style={{ color: "var(--color-text)", marginBottom: 8 }}>{t("auth.forgotSent")}</p>
            <Link to="/connexion" className="auth-link">{t("auth.backToLogin")}</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">{t("auth.email")}</label>
              <input
                id="email"
                type="email"
                name="email"
                required
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (error) setError(null); }}
                placeholder={t("auth.emailPlaceholder")}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? "..." : t("auth.sendResetLink")}
            </button>
          </form>
        )}

        <p className="auth-footer">
          <Link to="/connexion" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <FaArrowLeft size={12} /> {t("auth.backToLogin")}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
