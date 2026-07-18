import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FaTshirt,
  FaShoppingBasket,
  FaBaby,
  FaPuzzlePiece,
  FaBath,
  FaShieldAlt,
} from "react-icons/fa";
import "./CategoryCard.css";

const icons = {
  shirt: FaTshirt,
  basket: FaShoppingBasket,
  baby: FaBaby,
  puzzle: FaPuzzlePiece,
  bath: FaBath,
  shield: FaShieldAlt,
};

function CategoryCard({ category }) {
  const { t } = useTranslation();
  const Icon = icons[category.icon] || FaBaby;

  return (
    <Link to={`/boutique?categorie=${category.id}`} className="category-card">
      <span className="category-card-icon">
        <Icon />
      </span>
      <span className="category-card-name">{t(`categories.${category.id}`)}</span>
    </Link>
  );
}

export default CategoryCard;
