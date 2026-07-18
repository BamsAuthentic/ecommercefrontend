import { useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";
import { formatPrice } from "../utils/formatPrice";
import "./AdminOrders.css";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rejectOpen, setRejectOpen] = useState(null);
  const [rejectNotes, setRejectNotes] = useState({});

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await axiosClient.get("/orders", {
        params: { status: "paiement_signale" },
      });
      setOrders(data.orders || []);
    } catch (err) {
      console.error("Erreur lors du chargement des commandes", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleConfirm = async (id) => {
    if (!window.confirm("Confirmer le paiement de cette commande ?")) return;
    try {
      await axiosClient.patch(`/orders/${id}/confirm-payment`);
      setRejectOpen(null);
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || "Erreur lors de la confirmation");
    }
  };

  const handleReject = async (id) => {
    const reason = rejectNotes[id] || "";
    if (!window.confirm("Rejeter le paiement de cette commande ?")) return;
    try {
      await axiosClient.patch(`/orders/${id}/reject-payment`, { reason });
      setRejectOpen(null);
      setRejectNotes((prev) => ({ ...prev, [id]: "" }));
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || "Erreur lors du rejet");
    }
  };

  const shortId = (id) => id.slice(-6).toUpperCase();

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  if (loading) {
    return (
      <div className="container section">
        <div className="admin-loading">Chargement des commandes…</div>
      </div>
    );
  }

  return (
    <div className="container admin-orders">
      <h1>Commandes à valider</h1>
      <p className="subtitle">
        {orders.length} commande{orders.length !== 1 ? "s" : ""} en attente de vérification du paiement
      </p>

      {orders.length === 0 ? (
        <div className="admin-empty">
          <p>Aucune commande en attente de vérification.</p>
        </div>
      ) : (
        <div className="admin-orders-table-wrapper">
          <table className="admin-orders-table">
            <thead>
              <tr>
                <th>N° commande</th>
                <th>Client</th>
                <th>Téléphone</th>
                <th>Articles</th>
                <th>Montant</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>
                    <strong>{order.orderNumber}</strong>
                    <br />
                    <small style={{ color: "var(--color-text-muted)", fontSize: "0.75rem" }}>
                      #{shortId(order._id)}
                    </small>
                  </td>
                  <td>{order.user?.name || "—"}</td>
                  <td>{order.customerPhone || "—"}</td>
                  <td className="order-items-cell">
                    <ul>
                      {order.items.map((item, i) => (
                        <li key={i}>
                          {item.quantity}x {item.name}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td style={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                    {formatPrice(order.totalAmount)}
                  </td>
                  <td style={{ fontSize: "0.82rem", whiteSpace: "nowrap" }}>
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="actions-cell">
                    <div className="btn-group">
                      <button
                        className="btn-confirm"
                        onClick={() => handleConfirm(order._id)}
                      >
                        Confirmer le paiement
                      </button>

                      {rejectOpen === order._id ? (
                        <div className="reject-form">
                          <textarea
                            placeholder="Motif du rejet (optionnel)…"
                            value={rejectNotes[order._id] || ""}
                            onChange={(e) =>
                              setRejectNotes((prev) => ({
                                ...prev,
                                [order._id]: e.target.value,
                              }))
                            }
                          />
                          <div className="btn-group-inline">
                            <button
                              className="btn-reject"
                              onClick={() => handleReject(order._id)}
                            >
                              Confirmer le rejet
                            </button>
                            <button
                              style={{
                                background: "var(--color-border)",
                                color: "var(--color-text)",
                              }}
                              onClick={() => {
                                setRejectOpen(null);
                                setRejectNotes((prev) => ({ ...prev, [order._id]: "" }));
                              }}
                            >
                              Annuler
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          className="btn-reject"
                          onClick={() => setRejectOpen(order._id)}
                        >
                          Rejeter
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
