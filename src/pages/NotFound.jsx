import { Link } from "react-router-dom";
import { FaBaby } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import "./NotFound.css";

function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="not-found">
      <FaBaby />
      <h1>{t("notFound.title")}</h1>
      <p>{t("notFound.text")}</p>
      <Link to="/" className="btn btn-primary">
        {t("notFound.backHome")}
      </Link>
    </div>
  );
}

export default NotFound;
