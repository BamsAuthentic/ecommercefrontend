import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { useTranslation } from "react-i18next";

function StarRating({ rating, reviews }) {
  const { t } = useTranslation();
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  return (
    <div className="star-rating" aria-label={t("product.ratingAria", { rating })}>
      {Array.from({ length: full }).map((_, i) => (
        <FaStar key={`full-${i}`} />
      ))}
      {hasHalf && <FaStarHalfAlt />}
      {Array.from({ length: empty }).map((_, i) => (
        <FaRegStar key={`empty-${i}`} />
      ))}
      {reviews !== undefined && <span className="reviews-count">({reviews})</span>}
    </div>
  );
}

export default StarRating;
