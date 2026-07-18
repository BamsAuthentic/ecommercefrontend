import { Link } from "react-router-dom";
import {
  FaBaby,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPinterestP,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";
import "./Footer.css";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-icon">
              <FaBaby />
            </span>
            <span>
              Baby Essentials <strong>Hub</strong>
            </span>
          </Link>
          <p>{t("footer.description")}</p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#" aria-label="Pinterest">
              <FaPinterestP />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>{t("footer.shop")}</h4>
          <ul>
            <li><Link to="/boutique">{t("footer.allProducts")}</Link></li>
            <li><Link to="/boutique?categorie=vetements">{t("footer.clothing")}</Link></li>
            <li><Link to="/boutique?categorie=jouets">{t("footer.toys")}</Link></li>
            <li><Link to="/boutique?categorie=securite">{t("footer.safety")}</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>{t("footer.helpInfo")}</h4>
          <ul>
            <li><Link to="/a-propos">{t("footer.aboutUs")}</Link></li>
            <li><Link to="/contact">{t("footer.contactUs")}</Link></li>
            <li><Link to="/panier">{t("footer.shippingReturns")}</Link></li>
            <li><Link to="/connexion">{t("footer.myAccount")}</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>{t("footer.contactTitle")}</h4>
          <ul className="footer-contact">
            <li>
              <FaMapMarkerAlt /> Castors 1, Rue DD 78, Villa n°6, RDC, Dakar, Sénégal 
            </li>
            <li>
              <FaPhoneAlt /> +221 77 760 52 33
            </li>
            <li>
              <FaEnvelope /> nbamandji@gmail.com
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} Baby Essentials Hub. {t("footer.rights")}</p>
          <p>{t("footer.madeWith")}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
