import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./Newsletter.css";

function Newsletter() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
  };

  return (
    <section className="newsletter">
      <div className="container newsletter-inner">
        <div>
          <h2>{t("newsletter.title")}</h2>
          <p>{t("newsletter.text")}</p>
        </div>

        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            required
            placeholder={t("newsletter.placeholder")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label={t("newsletter.ariaLabel")}
          />
          <button type="submit" className="btn btn-accent">
            {sent ? t("newsletter.thanks") : t("newsletter.submit")}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;
