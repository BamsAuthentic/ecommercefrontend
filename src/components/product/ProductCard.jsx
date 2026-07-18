import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import StarRating from "../common/StarRating";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/formatPrice";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { t } = useTranslation();
  const { addToCart } = useCart();

  return (
    <article className="product-card card">
      {product.badge && (
        <span className={`badge badge-${product.badge}`}>
          {t(`badges.${product.badge}`)}
        </span>
      )}

      <Link to={`/produit/${product.slug}`} className="product-card-media">
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>

      <div className="product-card-body">
        <Link to={`/produit/${product.slug}`} className="product-card-name">
          {product.name}
        </Link>
        <StarRating rating={product.rating} reviews={product.reviews} />

        <div className="product-card-footer">
          <div className="product-card-price">
            <span className="price">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="price-old">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <button
            className="icon-btn add-btn"
            aria-label={t("product.addToCartAria", { name: product.name })}
            onClick={() => addToCart(product)}
          >
            <FaShoppingCart />
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
