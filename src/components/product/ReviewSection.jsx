import { useState, useEffect } from "react";
import { FaStar, FaUserCircle } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../context/AuthContext";
import StarRating from "../common/StarRating";
import axiosClient from "../../api/axiosClient";
import "./ReviewSection.css";

function ReviewSection({ productId, onReviewAdded }) {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [hoveredStar, setHoveredStar] = useState(0);

  const fetchReviews = async () => {
    try {
      const { data } = await axiosClient.get(`/reviews/${productId}`);
      setReviews(data);
    } catch {
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (productId) fetchReviews();
  }, [productId]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const { data } = await axiosClient.post(`/reviews/${productId}`, { rating, title, comment });
      setReviews((prev) => [data, ...prev]);
      setRating(5);
      setTitle("");
      setComment("");
      if (onReviewAdded) onReviewAdded();
    } catch (err) {
      setError(err.response?.data?.message || "Une erreur est survenue");
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <section className="reviews-section">
      <h2 className="reviews-title">{t("productDetail.reviewsTitle")}</h2>

      {isAuthenticated && (
        <form className="review-form card" onSubmit={handleSubmit}>
          <h3>{t("productDetail.writeReview")}</h3>
          {error && <p className="auth-error">{error}</p>}

          <div className="review-stars-input">
            <label>{t("productDetail.yourRating")}</label>
            <div className="star-picker">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`star-btn ${star <= (hoveredStar || rating) ? "active" : ""}`}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  aria-label={`${star} étoile${star > 1 ? "s" : ""}`}
                >
                  <FaStar />
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="review-title">{t("productDetail.reviewTitle")}</label>
            <input
              id="review-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t("productDetail.reviewTitlePlaceholder")}
              maxLength={100}
            />
          </div>

          <div className="field">
            <label htmlFor="review-comment">{t("productDetail.reviewComment")}</label>
            <textarea
              id="review-comment"
              rows="4"
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={t("productDetail.reviewCommentPlaceholder")}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting || !comment.trim()}>
            {submitting ? "..." : t("productDetail.submitReview")}
          </button>
        </form>
      )}

      {!isAuthenticated && (
        <p className="review-login-prompt">{t("productDetail.reviewLoginPrompt")}</p>
      )}

      <div className="reviews-list">
        {loading ? (
          <p className="reviews-loading">{t("shop.loading")}</p>
        ) : reviews.length === 0 ? (
          <p className="reviews-empty">{t("productDetail.noReviews")}</p>
        ) : (
          reviews.map((review) => (
            <div key={review._id} className="review-card">
              <div className="review-header">
                <FaUserCircle size={36} className="review-avatar" />
                <div>
                  <div className="review-author">{review.name}</div>
                  <div className="review-date">{formatDate(review.createdAt)}</div>
                </div>
                <div className="review-rating">
                  <StarRating rating={review.rating} />
                </div>
              </div>
              {review.title && <div className="review-title-text">{review.title}</div>}
              <p className="review-comment-text">{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default ReviewSection;
