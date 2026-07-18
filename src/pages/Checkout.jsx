import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaWhatsapp, FaCheckCircle, FaArrowLeft } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../utils/formatPrice";
import axiosClient from "../api/axiosClient";
import PaymentMethodIcon from "../components/common/PaymentMethodIcon";
import "./Checkout.css";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentReference, setPaymentReference] = useState("");
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Écran de confirmation
  const [order, setOrder] = useState(null);
  const [signalSent, setSignalSent] = useState(false);
  const [signalLoading, setSignalLoading] = useState(false);
  const [signalSuccess, setSignalSuccess] = useState(false);

  useEffect(() => {
    axiosClient.get("/orders/payment-methods").then(({ data }) => setPaymentMethods(data)).catch(() => {});
  }, []);

  if (!user) {
    navigate("/connexion");
    return null;
  }

  // ── Écran de confirmation ────────────────────

  if (order) {
    return (
      <div className="container">
        <div className="confirmation-screen">
          <div className="icon">
            <FaCheckCircle />
          </div>
          <h1>Commande confirmée !</h1>
          <p className="order-number">{order.order.orderNumber}</p>
          <p className="info-text">
            Votre commande a bien été enregistrée. Pour finaliser, envoyez-nous
            votre preuve de paiement Mobile Money via WhatsApp.
          </p>

          <a
            className="whatsapp-btn"
            href={order.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp size={22} />
            Envoyer ma commande sur WhatsApp
          </a>

          <button
            className={`signal-btn${signalSent ? " sent" : ""}`}
            disabled={signalLoading || signalSent}
            onClick={async () => {
              setSignalLoading(true);
              try {
                await axiosClient.patch(`/orders/${order.order._id}/signal-payment`);
                setSignalSent(true);
                setSignalSuccess(true);
              } catch (err) {
                setError(
                  err.response?.data?.message ||
                    "Erreur lors de la confirmation. Veuillez réessayer."
                );
              } finally {
                setSignalLoading(false);
              }
            }}
          >
            {signalLoading ? (
              <span className="btn-spinner" />
            ) : signalSent ? (
              "✓ Paiement signalé"
            ) : (
              "J'ai envoyé mon paiement"
            )}
          </button>

          {signalSuccess && (
            <p className="success-message">
              Nous vérifions votre paiement, vous recevrez une confirmation sous peu.
            </p>
          )}

          {error && <p className="checkout-error">{error}</p>}

          <Link to="/boutique" className="back-link">
            <FaArrowLeft style={{ marginRight: 6 }} />
            Retour à la boutique
          </Link>
        </div>
      </div>
    );
  }

  // ── Écran de commande ────────────────────────

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!phone.trim()) {
      setError("Veuillez saisir votre numéro de téléphone.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        items: items.map((item) => ({
          product: item.id,
          quantity: item.quantity,
        })),
        customerPhone: phone.trim(),
        paymentMethod,
        paymentReference: paymentReference.trim(),
      };

      const { data } = await axiosClient.post("/orders", payload);
      clearCart();
      setOrder(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Erreur lors de la création de la commande. Veuillez réessayer."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container checkout-page">
      <h1>Finaliser la commande</h1>

      <form className="checkout-layout" onSubmit={handleSubmit}>
        {/* Colonne gauche : articles */}
        <div className="checkout-items">
          {items.map((item) => (
            <div className="checkout-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="checkout-item-info">
                <div className="item-name">{item.name}</div>
                <div className="item-meta">
                  {item.quantity} x {formatPrice(item.price)}
                </div>
              </div>
              <div className="checkout-item-subtotal">
                {formatPrice(item.price * item.quantity)}
              </div>
            </div>
          ))}
        </div>

        {/* Colonne droite : résumé + formulaire */}
        <div className="checkout-summary">
          <h3>Récapitulatif</h3>

          <div className="checkout-summary-row">
            <span>Articles ({items.length})</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <div className="checkout-summary-row">
            <span>Livraison</span>
            <span>Gratuite</span>
          </div>
          <div className="checkout-summary-row checkout-summary-total">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>

          {error && <div className="checkout-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="phone">Numéro WhatsApp / Téléphone</label>
            <input
              id="phone"
              type="tel"
              placeholder="Ex: 77 123 45 67"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Mode de paiement</label>
            <div className="payment-methods-grid">
              {paymentMethods.map((method) => (
                <label
                  key={method.id}
                  className={`payment-method-card ${paymentMethod === method.id ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.id}
                    checked={paymentMethod === method.id}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="payment-method-icon"><PaymentMethodIcon methodId={method.id} /></span>
                  <span className="payment-method-label">{method.label}</span>
                </label>
              ))}
            </div>
          </div>

          {paymentMethod && (
            <div className="form-group">
              <label htmlFor="reference">
                {paymentMethod === "carte" ? "Numéro de transaction (optionnel)" : "Référence de paiement (optionnel)"}
              </label>
              <input
                id="reference"
                type="text"
                placeholder="Ex: 1234567890"
                value={paymentReference}
                onChange={(e) => setPaymentReference(e.target.value)}
              />
              <div className="help-text">
                {paymentMethod === "carte"
                  ? "Le numéro de confirmation de votre paiement par carte"
                  : "Le code de confirmation reçu par SMS après votre paiement Mobile Money"}
              </div>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={loading}
            style={{ padding: "14px 0", fontSize: "1.02rem" }}
          >
            {loading ? (
              <>
                <span className="btn-spinner" style={{ marginRight: 8 }} />
                Création en cours…
              </>
            ) : (
              "Commander"
            )}
          </button>

          <button
            type="button"
            className="btn btn-outline btn-block"
            onClick={() => navigate("/panier")}
            style={{ marginTop: 10 }}
          >
            Retour au panier
          </button>
        </div>
      </form>
    </div>
  );
}
