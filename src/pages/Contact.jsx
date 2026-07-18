import { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import axiosClient from "../api/axiosClient";
import "./Contact.css";

function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await axiosClient.post("/contact", form);
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <section className="contact-header">
        <div className="container">
          <span className="eyebrow">{t("contact.eyebrow")}</span>
          <h1>{t("contact.title")}</h1>
          <p>{t("contact.text")}</p>
        </div>
      </section>

      <div className="container contact-layout">
        <div className="contact-info">
          <div className="contact-info-item">
            <span className="contact-info-icon">
              <FaMapMarkerAlt />
            </span>
            <div>
              <h4>{t("contact.addressLabel")}</h4>
              <p>Castors 1, Rue DD 78, Villa n° 6, Dakar, Sénégal</p>
            </div>
          </div>
          <div className="contact-info-item">
            <span className="contact-info-icon">
              <FaPhoneAlt />
            </span>
            <div>
              <h4>{t("contact.phoneLabel")}</h4>
              <p>+221 77 760 52 33</p>
            </div>
          </div>
          <div className="contact-info-item">
            <span className="contact-info-icon">
              <FaEnvelope />
            </span>
            <div>
              <h4>{t("contact.emailLabel")}</h4>
              <p>nbamandji@gmail.com</p>
            </div>
          </div>
          <div className="contact-info-item">
            <span className="contact-info-icon">
              <FaClock />
            </span>
            <div>
              <h4>{t("contact.hoursLabel")}</h4>
              <p>{t("contact.hoursValue")}</p>
            </div>
          </div>
        </div>

        <form className="contact-form card" onSubmit={handleSubmit}>
          {error && <p className="auth-error">{error}</p>}
          <div className="field">
            <label htmlFor="name">{t("contact.formName")}</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder={t("contact.formNamePlaceholder")}
            />
          </div>
          <div className="field">
            <label htmlFor="email">{t("contact.formEmail")}</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder={t("contact.formEmailPlaceholder")}
            />
          </div>
          <div className="field">
            <label htmlFor="message">{t("contact.formMessage")}</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              required
              value={form.message}
              onChange={handleChange}
              placeholder={t("contact.formMessagePlaceholder")}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "..." : sent ? t("contact.sent") : t("contact.send")}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
