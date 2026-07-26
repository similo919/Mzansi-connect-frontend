import { useLocation, useNavigate } from 'react-router-dom';
import {
  formatDuration,
  formatFare,
  verificationColor,
  verificationLabel,
} from '../../utils/routeDisplay';

function RoutePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const route = location.state?.route;

  if (!route) {
    return (
      <div style={styles.page}>
        <section style={styles.card}>
          <h1 style={styles.title}>Route Details</h1>
          <p style={styles.text}>Select a route from search results to view details.</p>
          <button type="button" onClick={() => navigate('/app/search')} style={styles.primaryBtn}>
            Back to search
          </button>
        </section>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <section style={styles.card}>
        <button type="button" onClick={() => navigate(-1)} style={styles.backBtn}>
          Back
        </button>

        <div style={styles.header}>
          <div>
            <div style={styles.routeCode}>{route.routeCode}</div>
            <h1 style={styles.title}>{route.routeName}</h1>
            <p style={styles.text}>{route.startingArea?.name} to {route.destinationArea?.name}</p>
          </div>
          <span style={{ ...styles.badge, background: verificationColor(route.verificationStatus) }}>
            {verificationLabel(route.verificationStatus)}
          </span>
        </div>

        <div style={styles.statsGrid}>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Current fare</span>
            <strong>{formatFare(route.currentFare)}</strong>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Duration</span>
            <strong>{formatDuration(route.estimatedDurationMinutes)}</strong>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Waiting time</span>
            <strong>{formatDuration(route.estimatedWaitingMinutes)}</strong>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Operating hours</span>
            <strong>{route.operatingHours || 'Not available'}</strong>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Ranks</h2>
          <p style={styles.text}><strong>Departure:</strong> {route.departureRank?.name || 'Not listed'}</p>
          <p style={styles.text}><strong>Arrival:</strong> {route.arrivalRank?.name || 'Not listed'}</p>
          <p style={styles.text}><strong>Taxi sign:</strong> {route.taxiSign || 'Ask marshal'}</p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Travel Instructions</h2>
          <p style={styles.text}><strong>Boarding:</strong> {route.boardingInstructions || 'No boarding instructions available.'}</p>
          <p style={styles.text}><strong>Drop-off:</strong> {route.dropOffInstructions || 'No drop-off instructions available.'}</p>
          {route.travelNotes && <p style={styles.text}><strong>Notes:</strong> {route.travelNotes}</p>}
        </div>
      </section>
    </div>
  );
}

export default RoutePage;

const styles = {
  page: {
    padding: '40px 20px',
    minHeight: '85vh',
    background: '#f3f4f6',
  },
  card: {
    maxWidth: '900px',
    margin: '0 auto',
    background: '#fff',
    borderRadius: '12px',
    padding: '28px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
  },
  backBtn: {
    width: 'auto',
    marginBottom: '20px',
    padding: '8px 14px',
    background: '#e5e7eb',
    color: '#111827',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '700',
  },
  primaryBtn: {
    width: 'auto',
    padding: '10px 16px',
    background: '#111827',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '700',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '18px',
    alignItems: 'flex-start',
    marginBottom: '22px',
  },
  routeCode: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: '#6b7280',
  },
  title: {
    margin: '4px 0',
    fontSize: '2rem',
    color: '#111827',
  },
  text: {
    color: '#374151',
    margin: '6px 0',
  },
  badge: {
    color: '#fff',
    borderRadius: '999px',
    padding: '6px 10px',
    fontSize: '0.75rem',
    fontWeight: '700',
    whiteSpace: 'nowrap',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
    gap: '12px',
    marginBottom: '22px',
  },
  statBox: {
    background: '#f8fafc',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '12px',
  },
  statLabel: {
    display: 'block',
    fontSize: '0.75rem',
    color: '#6b7280',
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: '4px',
  },
  section: {
    borderTop: '1px solid #e5e7eb',
    paddingTop: '18px',
    marginTop: '18px',
  },
  sectionTitle: {
    fontSize: '1.15rem',
    color: '#111827',
    margin: '0 0 8px',
  },
};
