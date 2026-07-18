import { Link, useNavigate } from "react-router-dom";
import { FaMinus, FaPlus, FaTrash, FaShoppingBasket } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";
import "./Cart.css";

function Cart() {
  const { t } = useTranslation();
  const { items, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate("/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="container cart-empty">
        <FaShoppingBasket />
        <h1>{t("cart.emptyTitle")}</h1>
        <p>{t("cart.emptyText")}</p>
        <Link to="/boutique" className="btn btn-primary">
          {t("cart.discoverShop")}
        </Link>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h1>{t("cart.title", { count: items.length })}</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <Link to={`/produit/${item.slug}`}>{item.name}</Link>
                <span className="cart-item-price">{formatPrice(item.price)}</span>
              </div>

              <div className="quantity-picker">
                <button
                  aria-label={t("product.decreaseQty")}
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  <FaMinus />
                </button>
                <span>{item.quantity}</span>
                <button
                  aria-label={t("product.increaseQty")}
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  <FaPlus />
                </button>
              </div>

              <span className="cart-item-subtotal">
                {formatPrice(item.price * item.quantity)}
              </span>

              <button
                className="cart-item-remove"
                aria-label={t("cart.removeAria", { name: item.name })}
                onClick={() => removeFromCart(item.id)}
              >
                <FaTrash />
              </button>
            </div>
          ))}

          <button className="clear-cart-btn" onClick={clearCart}>
            {t("cart.clearCart")}
          </button>
        </div>

        <aside className="cart-summary">
          <h3>{t("cart.summaryTitle")}</h3>
          <div className="cart-summary-row">
            <span>{t("cart.subtotal")}</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <div className="cart-summary-row">
            <span>{t("cart.shipping")}</span>
            <span>{t("cart.free")}</span>
          </div>
          <div className="cart-summary-row cart-summary-total">
            <span>{t("cart.total")}</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <button className="btn btn-primary btn-block" onClick={handleCheckout}>
            {t("cart.checkout")}
          </button>
          <button className="btn btn-outline btn-block" onClick={() => navigate("/boutique")}>
            {t("cart.continueShopping")}
          </button>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
