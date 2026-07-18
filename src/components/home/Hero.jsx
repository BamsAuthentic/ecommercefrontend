import { Link } from "react-router-dom";
import { FaShieldAlt, FaTruck, FaLeaf } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import heroImg from "../../assets/hero.jpg";
import "./Hero.css";

function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <span className="section-heading eyebrow">{t("hero.eyebrow")}</span>
          <h1>
            {t("hero.titleBefore")} <span>{t("hero.titleHighlight")}</span>
            {t("hero.titleAfter")}
          </h1>
          <p>{t("hero.description")}</p>
          <div className="hero-actions">
            <Link to="/boutique" className="btn btn-primary">
              {t("hero.ctaShop")}
            </Link>
            <Link to="/a-propos" className="btn btn-outline">
              {t("hero.ctaStory")}
            </Link>
          </div>

          <ul className="hero-trust">
            <li>
              <FaTruck /> {t("hero.trustShipping")}
            </li>
            <li>
              <FaShieldAlt /> {t("hero.trustPayment")}
            </li>
            <li>
              <FaLeaf /> {t("hero.trustCertified")}
            </li>
          </ul>
        </div>

        <div className="hero-media">
          <img
            src={heroImg}
            alt={t("hero.imageAlt")}
          />
          <div className="hero-media-badge">
            <strong>{t("hero.badgeCount")}</strong>
            <span>{t("hero.badgeText")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
