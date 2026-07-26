import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../api/client';
import { collectionFromResponse } from '../../utils/routeDisplay';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

function ReviewPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const route = location.state?.route;
  const routeId = route?.routeId || route?.id;

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [editForm, setEditForm] = useState({ rating: '5', comment: '' });
  const [loading, setLoading] = useState(Boolean(routeId));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadReviews = async ({ showLoading = true } = {}) => {
    if (!routeId) return;
    if (showLoading) setLoading(true);
    setError('');

    try {
      const response = await api.get(`/reviews/route/${routeId}`);
      setReviews(collectionFromResponse(response.data));
    } catch (reviewError) {
      setError(reviewError.response?.data?.message || 'Could not load route reviews.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!routeId) return undefined;

    let active = true;

    async function fetchReviews() {
      try {
        const response = await api.get(`/reviews/route/${routeId}`);
        if (active) {
          setReviews(collectionFromResponse(response.data));
        }
      } catch (reviewError) {
        if (active) {
          setError(reviewError.response?.data?.message || 'Could not load route reviews.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchReviews();

    return () => {
      active = false;
    };
  }, [routeId]);

  const handleReviewSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!routeId) {
      setError('Choose a route before leaving a review.');
      return;
    }

    if (!comment.trim()) {
      setError('Review comment is required.');
      return;
    }

    setSubmitting(true);

    try {
      await api.post('/reviews', {
        routeId,
        rating: Number(rating),
        comment: comment.trim(),
      });
      setComment('');
      setRating('5');
      await loadReviews();
    } catch (submitError) {
      if (submitError.response?.status === 403) {
        setError('You are not authorized to submit this review.');
      } else {
        setError(submitError.response?.data?.message || 'Could not submit review.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const startEditing = (review) => {
    setEditingReviewId(review.id);
    setEditForm({
      rating: String(review.rating || 5),
      comment: review.comment || '',
    });
  };

  const handleEditSubmit = async (event, reviewId) => {
    event.preventDefault();
    setError('');

    try {
      await api.put(`/reviews/${reviewId}`, {
        rating: Number(editForm.rating),
        comment: editForm.comment.trim(),
      });
      setEditingReviewId(null);
      await loadReviews();
    } catch (editError) {
      if (editError.response?.status === 403) {
        setError('You can only edit your own reviews.');
      } else {
        setError(editError.response?.data?.message || 'Could not update review.');
      }
    }
  };

  const handleDelete = async (reviewId) => {
    setError('');

    try {
      await api.delete(`/reviews/${reviewId}`);
      await loadReviews();
    } catch (deleteError) {
      if (deleteError.response?.status === 403) {
        setError('You can only delete your own reviews.');
      } else {
        setError(deleteError.response?.data?.message || 'Could not delete review.');
      }
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>
        <h1 style={styles.title}>Route Reviews</h1>

        {!routeId ? (
          <section style={styles.card}>
            <p style={styles.text}>Reviews are linked to a specific taxi route.</p>
            <button type="button" onClick={() => navigate('/app/search')} style={styles.primaryBtn}>
              Find a route
            </button>
          </section>
        ) : (
          <>
            <section style={styles.summaryCard}>
              <h2 style={styles.routeName}>{route.routeName}</h2>
              <p style={styles.text}>{route.startingArea?.name} to {route.destinationArea?.name}</p>
            </section>

            {error && <div style={styles.error}>{error}</div>}

            <section style={styles.card}>
              <h2 style={styles.sectionTitle}>Leave a review</h2>
              <form onSubmit={handleReviewSubmit} style={styles.form}>
                <select value={rating} onChange={(event) => setRating(event.target.value)} style={styles.input}>
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Very Good</option>
                  <option value="3">3 - Average</option>
                  <option value="2">2 - Poor</option>
                  <option value="1">1 - Terrible</option>
                </select>
                <textarea
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder="Share your route experience..."
                  maxLength={1000}
                  style={styles.textarea}
                  required
                />
                <button type="submit" disabled={submitting} style={styles.primaryBtn}>
                  {submitting ? 'Submitting...' : 'Submit review'}
                </button>
              </form>
            </section>

            <section style={styles.card}>
              <h2 style={styles.sectionTitle}>Approved reviews</h2>
              {loading && <p style={styles.text}>Loading reviews...</p>}
              {!loading && reviews.length === 0 && <p style={styles.text}>No approved reviews yet.</p>}
              {!loading && reviews.map((review) => (
                <article key={review.id} style={styles.review}>
                  {editingReviewId === review.id ? (
                    <form onSubmit={(event) => handleEditSubmit(event, review.id)} style={styles.form}>
                      <select
                        value={editForm.rating}
                        onChange={(event) => setEditForm({ ...editForm, rating: event.target.value })}
                        style={styles.input}
                      >
                        <option value="5">5 - Excellent</option>
                        <option value="4">4 - Very Good</option>
                        <option value="3">3 - Average</option>
                        <option value="2">2 - Poor</option>
                        <option value="1">1 - Terrible</option>
                      </select>
                      <textarea
                        value={editForm.comment}
                        onChange={(event) => setEditForm({ ...editForm, comment: event.target.value })}
                        maxLength={1000}
                        style={styles.textarea}
                        required
                      />
                      <div style={styles.actions}>
                        <button type="submit" style={styles.smallBtn}>Save</button>
                        <button type="button" onClick={() => setEditingReviewId(null)} style={styles.mutedBtn}>Cancel</button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div style={styles.reviewHeader}>
                        <strong>{review.user?.firstName || review.userName || 'Passenger'}</strong>
                        <span style={styles.rating}>{review.rating} / 5</span>
                      </div>
                      <p style={styles.text}>{review.comment}</p>
                      {(review.canEdit || review.ownedByCurrentUser || review.mine) && (
                        <div style={styles.actions}>
                          <button type="button" onClick={() => startEditing(review)} style={styles.smallBtn}>Edit</button>
                          <button type="button" onClick={() => handleDelete(review.id)} style={styles.dangerBtn}>Delete</button>
                        </div>
                      )}
                    </>
                  )}
                </article>
              ))}
            </section>
          </>
        )}
      </div>
    </div>
  );
}

export default ReviewPage;

const styles = {
  page: {
    minHeight: '85vh',
    padding: '40px 20px',
    background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bgImage}) center/cover no-repeat`,
  },
  wrapper: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  title: {
    color: '#ffffff',
    marginBottom: '24px',
    textShadow: '0 2px 4px rgba(0,0,0,0.3)',
  },
  card: {
    background: 'rgba(255, 255, 255, 0.96)',
    backdropFilter: 'blur(8px)',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
    marginBottom: '24px',
  },
  summaryCard: {
    background: 'rgba(248, 249, 250, 0.96)',
    backdropFilter: 'blur(8px)',
    padding: '20px',
    borderRadius: '12px',
    marginBottom: '24px',
    border: '1px solid #e9ecef',
    boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
  },
  routeName: {
    color: '#111827',
    margin: '0 0 4px',
  },
  sectionTitle: {
    color: '#111827',
    fontSize: '1.2rem',
    margin: '0 0 14px',
  },
  text: {
    color: '#374151',
    margin: '6px 0',
    lineHeight: '1.5',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  input: {
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    background: '#fff',
  },
  textarea: {
    width: '100%',
    minHeight: '100px',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    outline: 'none',
    resize: 'vertical',
    boxSizing: 'border-box',
  },
  primaryBtn: {
    width: 'auto',
    alignSelf: 'flex-start',
    padding: '11px 18px',
    backgroundColor: '#FFD15C',
    color: '#1a1a1a',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '700',
  },
  review: {
    borderTop: '1px solid #e5e7eb',
    padding: '14px 0',
  },
  reviewHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '12px',
    color: '#111827',
  },
  rating: {
    color: '#111827',
    fontWeight: '700',
  },
  actions: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  smallBtn: {
    width: 'auto',
    padding: '7px 12px',
    borderRadius: '6px',
    background: '#111827',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
  },
  mutedBtn: {
    width: 'auto',
    padding: '7px 12px',
    borderRadius: '6px',
    background: '#e5e7eb',
    color: '#111827',
    border: 'none',
    cursor: 'pointer',
  },
  dangerBtn: {
    width: 'auto',
    padding: '7px 12px',
    borderRadius: '6px',
    background: '#dc2626',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
  },
  error: {
    background: '#fee2e2',
    color: '#991b1b',
    borderRadius: '8px',
    padding: '10px',
    marginBottom: '14px',
    fontSize: '0.9rem',
  },
};
