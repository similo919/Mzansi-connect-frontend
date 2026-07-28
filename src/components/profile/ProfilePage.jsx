import { useEffect, useState } from 'react';
import api from '../../api/client';
import { getStoredUser, normalizeUser, setAuthSession } from '../../auth/session';
import { collectionFromResponse, formatDuration, formatFare } from '../../utils/routeDisplay';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

export default function ProfilePage() {
  const [user, setUser] = useState(() => getStoredUser());
  const [savedRoutes, setSavedRoutes] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function fetchProfile() {
      const [meResult, savedRoutesResult, reviewsResult] = await Promise.allSettled([
        api.get('/auth/me'),
        api.get('/saved-routes'),
        api.get('/reviews/me'),
      ]);

      if (!active) return;

      if (meResult.status === 'fulfilled') {
        const currentUser = normalizeUser(meResult.value.data);
        setUser(currentUser);
        setAuthSession({
          token: localStorage.getItem('accessToken'),
          roles: currentUser?.roles || [],
          user: currentUser,
        });
      }

      if (savedRoutesResult.status === 'fulfilled') {
        setSavedRoutes(collectionFromResponse(savedRoutesResult.value.data));
      }

      if (reviewsResult.status === 'fulfilled') {
        setReviews(collectionFromResponse(reviewsResult.value.data));
      }

      const failures = [meResult, savedRoutesResult, reviewsResult].filter((result) => result.status === 'rejected');
      if (failures.length) {
        setError('Some profile sections could not be loaded.');
      }

      setLoading(false);
    }

    fetchProfile();

    return () => {
      active = false;
    };
  }, []);

  const handleRemoveSavedRoute = async (savedRoute) => {
    const routeId = savedRoute.route?.routeId || savedRoute.route?.id || savedRoute.routeId;
    if (!routeId) return;

    try {
      await api.delete(`/saved-routes/${routeId}`);
      setSavedRoutes((current) => current.filter((item) => item !== savedRoute));
    } catch (removeError) {
      setError(removeError.response?.data?.message || 'Could not remove saved route.');
    }
  };

  const renderSavedRoute = (savedRoute) => {
    const route = savedRoute.route || savedRoute;

    return (
      <li key={savedRoute.id || route.routeId || route.id} style={styles.listItem}>
        <div>
          <strong>{route.routeName}</strong>
          <div style={styles.meta}>
            {route.startingArea?.name} to {route.destinationArea?.name}
          </div>
          <div style={styles.meta}>
            {formatFare(route.currentFare)} - {formatDuration(route.estimatedDurationMinutes)}
          </div>
        </div>
        <button type="button" onClick={() => handleRemoveSavedRoute(savedRoute)} style={styles.removeBtn}>
          Remove
        </button>
      </li>
    );
  };

  const displayName = user?.displayName || [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'Not provided';
  const displayEmail = user?.email || 'Not provided';
  const displayRoles = (user?.roles || []).join(', ') || 'ROLE_USER';

  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>
        <h1 style={styles.title}>My Account Profile</h1>

        {error && <div style={styles.error}>{error}</div>}
        {loading && <div style={styles.card}>Loading profile...</div>}

        {!loading && (
          <>
            <section style={styles.card}>
              <h2 style={styles.sectionTitle}>User Information</h2>
              {user ? (
                <>
                  <p style={styles.text}><strong>Name:</strong> {displayName}</p>
                  <p style={styles.text}><strong>Email:</strong> {displayEmail}</p>
                  <p style={styles.text}><strong>Status:</strong> {user.enabled ? 'Enabled' : 'Disabled'}</p>
                  <p style={styles.text}><strong>Roles:</strong> {displayRoles}</p>
                  {user.createdAt && <p style={styles.text}><strong>Created:</strong> {new Date(user.createdAt).toLocaleString()}</p>}
                </>
              ) : (
                <p style={styles.text}>Account information is unavailable.</p>
              )}
            </section>

            <section style={styles.card}>
              <h2 style={styles.sectionTitle}>Saved Taxi Routes</h2>
              {savedRoutes.length === 0 ? (
                <p style={styles.text}>No saved routes yet.</p>
              ) : (
                <ul style={styles.list}>
                  {savedRoutes.map(renderSavedRoute)}
                </ul>
              )}
            </section>

            <section style={styles.card}>
              <h2 style={styles.sectionTitle}>My Reviews</h2>
              {reviews.length === 0 ? (
                <p style={styles.text}>You have not posted any reviews yet.</p>
              ) : (
                <ul style={styles.list}>
                  {reviews.map((review) => (
                    <li key={review.id} style={styles.listItem}>
                      <div>
                        <strong>{review.route?.routeName || 'Route review'}</strong>
                        <div style={styles.meta}>{review.rating} / 5 - {review.status}</div>
                        <p style={styles.text}>{review.comment}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '85vh',
    padding: '40px 20px',
    background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bgImage}) center/cover no-repeat`,
  },
  wrapper: {
    maxWidth: '850px',
    margin: '0 auto',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '24px',
    color: '#ffffff',
    textShadow: '0 2px 4px rgba(0,0,0,0.3)',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    backdropFilter: 'blur(8px)',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
    marginBottom: '24px',
    color: '#374151',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    margin: '0 0 12px',
    color: '#111827',
  },
  text: {
    color: '#374151',
    margin: '6px 0',
  },
  meta: {
    color: '#6b7280',
    fontSize: '0.88rem',
    marginTop: '4px',
  },
  list: {
    listStyleType: 'none',
    padding: 0,
    margin: 0,
  },
  listItem: {
    borderTop: '1px solid #e5e7eb',
    padding: '14px 0',
    color: '#374151',
    display: 'flex',
    justifyContent: 'space-between',
    gap: '16px',
    alignItems: 'flex-start',
  },
  removeBtn: {
    width: 'auto',
    padding: '7px 12px',
    borderRadius: '6px',
    border: 'none',
    background: '#dc2626',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: '700',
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
