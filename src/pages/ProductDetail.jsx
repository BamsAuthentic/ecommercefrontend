import { useEffect, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { FaShoppingCart, FaMinus, FaPlus, FaTruck, FaShieldAlt, FaLeaf } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import StarRating from "../components/common/StarRating";
import ProductCard from "../components/product/ProductCard";
import ReviewSection from "../components/product/ReviewSection";
import { categories } from "../data/products";
import { fetchProductBySlug, fetchRelatedProducts } from "../api/productService";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";
import "./ProductDetail.css";

function ProductDetail() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [refreshReviews] = useState(0);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    setProduct(null);
    setQuantity(1);

    fetchProductBySlug(slug)
      .then(async (fetched) => {
        setProduct(fetched);
        const relatedProducts = await fetchRelatedProducts(fetched).catch(() => []);
        setRelated(relatedProducts);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (notFound) {
    return <Navigate to="/boutique" replace />;
  }

  if (loading || !product) {
    return (
      <div className="product-detail">
        <div className="container">
          <p className="product-detail-loading">{t("shop.loading")}</p>
        </div>
      </div>
    );
  }

  const categoryId = categories.find((c) => c.id === product.category)?.id;

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="product-detail">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">{t("productDetail.breadcrumbHome")}</Link> /{" "}
          <Link to="/boutique">{t("productDetail.breadcrumbShop")}</Link> /{" "}
          <span>{product.name}</span>
        </nav>

        <div className="product-detail-grid">
          <div className="product-detail-media">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-detail-info">
            {product.badge && (
              <span className={`badge badge-${product.badge}`}>
                {t(`badges.${product.badge}`)}
              </span>
            )}
            {categoryId && (
              <span className="product-detail-category">{t(`categories.${categoryId}`)}</span>
            )}
            <h1>{product.name}</h1>
            <StarRating rating={product.rating} reviews={product.reviews} />

            <div className="product-detail-price">
              <span className="price">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="price-old">{formatPrice(product.oldPrice)}</span>
              )}
            </div>

            <p className="product-detail-desc">{product.description}</p>

            <div className="product-detail-actions">
              <div className="quantity-picker">
                <button
                  aria-label={t("product.decreaseQty")}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <FaMinus />
                </button>
                <span>{quantity}</span>
                <button
                  aria-label={t("product.increaseQty")}
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  <FaPlus />
                </button>
              </div>

              <button className="btn btn-primary" onClick={handleAdd}>
                <FaShoppingCart /> {added ? t("productDetail.added") : t("productDetail.addToCart")}
              </button>
            </div>

            <ul className="product-detail-perks">
              <li>
                <FaTruck /> {t("productDetail.shippingEstimate")}
              </li>
              <li>
                <FaShieldAlt /> {t("productDetail.securePayment")}
              </li>
              <li>
                <FaLeaf /> {t("productDetail.safeMaterials")}
              </li>
            </ul>
          </div>
        </div>

        {related.length > 0 && (
          <section className="section">
            <div className="section-heading">
              <span className="eyebrow">{t("productDetail.relatedEyebrow")}</span>
              <h2>{t("productDetail.relatedTitle")}</h2>
            </div>
            <div className="product-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        <ReviewSection productId={product.id} key={refreshReviews} />
      </div>
    </div>
  );
}

export default ProductDetail;
