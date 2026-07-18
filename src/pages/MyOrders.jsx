import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBox, FaWhatsapp } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import axiosClient from "../api/axiosClient";
import { formatPrice } from "../utils/formatPrice";
import "./MyOrders.css";

const STATUS_LABELS = {
  en_attente_paiement: "En attente de paiement",
  paiement_signale: "Paiement signalé",
  payee: "Payée",
  en_preparation: "En préparation",
  expediee: "Expédiée",
  annulee: "Annulée",
};

const STATUS_BADGES = {
  en_attente_paiement: "badge-warning",
  paiement_signale: "badge-info",
  payee: "badge-success",
  en_preparation: "badge-info",
  expediee: "badge-success",
  annulee: "badge-danger",
};

function MyOrders() {
  const { t } = useTranslation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosClient
      .get("/orders/my")
      .then(({ data }) => setOrders(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="container section">
        <div className="admin-loading">{t("shop.loading")}</div>
      </div>
    );
  }

  return (
    <div className="container my-orders-page">
      <div className="my-orders-header">
        <FaBox size={28} />
        <h1>{t("orders.myOrders")}</h1>
      </div>
      <p className="my-orders-count">
        {orders.length === 0
          ? t("orders.noOrders")
          : `${orders.length} commande${orders.length > 1 ? "s" : ""}`}
      </p>

      {orders.length === 0 ? (
        <div className="my-orders-empty">
          <p>{t("orders.noOrdersText")}</p>
          <Link to="/boutique" className="btn btn-primary">{t("orders.startShopping")}</Link>
        </div>
      ) : (
        <div className="my-orders-list">
          {orders.map((order) => (
            <div key={order._id} className="my-order-card">
              <div className="my-order-header">
                <div>
                  <span className="my-order-number">{order.orderNumber}</span>
                  <span className={`my-order-status ${STATUS_BADGES[order.status] || ""}`}>
                    {STATUS_LABELS[order.status] || order.status}
                  </span>
                </div>
                <span className="my-order-date">
                  {new Date(order.createdAt).toLocaleDateString("fr-FR", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>

              <div className="my-order-items">
                {order.items.map((item, i) => (
                  <div key={i} className="my-order-item">
                    <span className="my-order-item-qty">{item.quantity}x</span>
                    <span className="my-order-item-name">{item.name}</span>
                    <span className="my-order-item-price">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="my-order-footer">
                <div className="my-order-total">
                  <span>{t("orders.total")}</span>
                  <strong>{formatPrice(order.totalAmount)}</strong>
                </div>
                <div className="my-order-actions">
                  {order.status === "en_attente_paiement" && (
                    <Link
                      to={`/checkout?order=${order._id}`}
                      className="btn btn-sm btn-primary"
                    >
                      <FaWhatsapp /> {t("orders.payNow")}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
