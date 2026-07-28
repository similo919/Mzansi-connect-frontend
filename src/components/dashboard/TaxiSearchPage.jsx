import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/client';
import { fetchAreas, fetchCurrentFare, searchRoutes } from '../../api/routeApi';
import {
  formatDuration,
  formatFare,
  verificationColor,
  verificationLabel,
} from '../../utils/routeDisplay';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

function TaxiSearchPage() {
  const [areas, setAreas] = useState([]);
  const [startingAreaId, setStartingAreaId] = useState('');
  const [destinationAreaId, setDestinationAreaId] = useState('');
  const [routes, setRoutes] = useState([]);
  const [loadingAreas, setLoadingAreas] = useState(true);
  const [searching, setSearching] = useState(false);
  const [savingRouteId, setSavingRouteId] = useState(null);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;

    fetchAreas()
      .then((areaData) => {
        if (mounted) {
          setAreas(areaData.filter((area) => area.active !== false));
        }
      })
      .catch((areaError) => {
        if (mounted) {
          setError(areaError.message || 'Could not load areas from the backend.');
        }
      })
      .finally(() => {
        if (mounted) setLoadingAreas(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  async function handleRouteSearch(event) {
    event.preventDefault();
    setError('');

    if (!startingAreaId || !destinationAreaId) {
      setError('Please select both a departure and destination.');
      return;
    }

    if (startingAreaId === destinationAreaId) {
      setError('Departure and destination cannot be the same.');
      return;
    }

    setSearching(true);
    setHasSearched(true);
    setRoutes([]);

    try {
      const routeResults = await searchRoutes(startingAreaId, destinationAreaId);
      const routesWithFares = await Promise.all(routeResults.map(async (route) => {
        if (route.currentFare) return route;

        const routeId = route.routeId || route.id;
        if (!routeId) return route;

        try {
          const currentFare = await fetchCurrentFare(routeId);
          return {
            ...route,
            currentFare,
          };
        } catch {
          return route;
        }
      }));

      setRoutes(routesWithFares);
    } catch (searchError) {
      setRoutes([]);
      setError(searchError.message || 'Could not search routes.');
    } finally {
      setSearching(false);
    }
  }

  const handleSaveRoute = async (routeId) => {
    setError('');
    setSavingRouteId(routeId);

    try {
      await api.post(`/saved-routes/${routeId}`);
    } catch (saveError) {
      if (saveError.response?.status === 409) {
        setError('This route is already saved.');
      } else if (saveError.response?.status === 403) {
        setError('You are not authorized to save this route.');
      } else {
        setError(saveError.response?.data?.message || 'Could not save route.');
      }
    } finally {
      setSavingRouteId(null);
    }
  };

  const renderRouteCard = (route) => {
    const statusColor = verificationColor(route.verificationStatus);
    const parentFallbackUsed = route.parentFallbackUsed || route.inheritedFromParent;
    const requestedStartingAreaName =
      route.requestedStartingAreaName ||
      route.requestedStartingArea?.name ||
      route.startingArea?.name ||
      'the selected area';
    const actualRouteStartingAreaName =
      route.actualRouteStartingAreaName ||
      route.routeStartingArea?.name ||
      route.startingArea?.name ||
      'the assigned pickup area';
    const destinationAreaName =
      route.destinationArea?.name ||
      route.destinationAreaName ||
      'your destination';
    const departureRankName =
      route.departureRank?.name ||
      route.departureRankName ||
      'the assigned pickup point';

    return (
      <article key={route.routeId || route.id} style={styles.routeCard}>
        <div style={styles.cardHeader}>
          <div>
            <div style={styles.routeCode}>{route.routeCode}</div>
            <h2 style={styles.routeName}>{route.routeName}</h2>
            <p style={styles.routePath}>
              {route.startingArea?.name} to {route.destinationArea?.name}
            </p>
            <p style={styles.routeMeta}>
              <strong>Type:</strong> {route.routeType || 'Not specified'}
            </p>
            <p style={styles.routeMeta}>
              <strong>Route code:</strong> {route.routeCode || 'Not specified'}
            </p>
          </div>
          <span style={{ ...styles.badge, background: statusColor }}>
            {verificationLabel(route.verificationStatus)}
          </span>
        </div>

        <div style={styles.statsGrid}>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Current fare</span>
            <strong style={styles.statValue}>{formatFare(route.currentFare)}</strong>
            {route.currentFare?.fareType && <span style={styles.statSub}>{route.currentFare.fareType}</span>}
          </div>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Duration</span>
            <strong style={styles.statValue}>{formatDuration(route.estimatedDurationMinutes)}</strong>
            {route.estimatedDurationMinutes != null && (
              <span style={styles.statSub}>{route.estimatedDurationMinutes} minutes</span>
            )}
          </div>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Waiting time</span>
            <strong style={styles.statValue}>{formatDuration(route.estimatedWaitingMinutes)}</strong>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Taxi sign</span>
            <strong style={styles.statValue}>{route.taxiSign || 'Ask marshal'}</strong>
          </div>
        </div>

        <div style={styles.rankGrid}>
          <div>
            <span style={styles.statLabel}>Departure rank</span>
            <p style={styles.rankName}>{route.departureRank?.name || 'Not listed'}</p>
          </div>
          <div>
            <span style={styles.statLabel}>Arrival rank</span>
            <p style={styles.rankName}>{route.arrivalRank?.name || 'Not listed'}</p>
          </div>
        </div>

        <div style={styles.instructions}>
          {parentFallbackUsed && (
            <div style={styles.fallbackNotice}>
              <p><strong>Route found using {actualRouteStartingAreaName}.</strong></p>
              <p>
                Travel from {requestedStartingAreaName} to {departureRankName}, then follow the route from {actualRouteStartingAreaName} to {destinationAreaName}.
              </p>
            </div>
          )}
          {route.routeType === 'CONNECTING' && (
            <p style={styles.connectingNotice}>This journey requires changing taxis.</p>
          )}
          <p><strong>Boarding:</strong> {route.boardingInstructions || 'No boarding instructions available.'}</p>
          <p><strong>Drop-off:</strong> {route.dropOffInstructions || 'No drop-off instructions available.'}</p>
          <p><strong>Operating hours:</strong> {route.operatingHours || 'Not available'}</p>
          {route.travelNotes && <p><strong>Notes:</strong> {route.travelNotes}</p>}
        </div>

        <div style={styles.actions}>
          <button
            type="button"
            onClick={() => handleSaveRoute(route.routeId || route.id)}
            disabled={savingRouteId === (route.routeId || route.id)}
            style={styles.saveBtn}
          >
            {savingRouteId === (route.routeId || route.id) ? 'Saving...' : 'Save route'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/app/reviews', { state: { route } })}
            style={styles.secondaryBtn}
          >
            Route reviews
          </button>
          <button
            type="button"
            onClick={() => navigate('/app/routes', { state: { route } })}
            style={styles.secondaryBtn}
          >
            View details
          </button>
        </div>
      </article>
    );
  };

  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>
        <section style={styles.searchCard}>
          <h1 style={styles.title}>Taxi Route Search</h1>
          <p style={styles.subtitle}>Choose areas to find verified routes with fares, ranks, and instructions.</p>

          {error && <div style={styles.error}>{error}</div>}

          <form onSubmit={handleRouteSearch} style={styles.form}>
            <select
              value={startingAreaId}
              onChange={(event) => setStartingAreaId(event.target.value)}
              style={styles.input}
              disabled={loadingAreas}
              required
            >
              <option value="">{loadingAreas ? 'Loading departure areas...' : 'Select departure area'}</option>
              {areas.map((area) => (
                <option key={area.id} value={area.id}>{area.name}</option>
              ))}
            </select>

            <select
              value={destinationAreaId}
              onChange={(event) => setDestinationAreaId(event.target.value)}
              style={styles.input}
              disabled={loadingAreas}
              required
            >
              <option value="">{loadingAreas ? 'Loading destinations...' : 'Select destination area'}</option>
              {areas
                .filter((area) => String(area.id) !== String(startingAreaId))
                .map((area) => (
                  <option key={area.id} value={area.id}>{area.name}</option>
                ))}
            </select>

            <button
              type="submit"
              disabled={searching || loadingAreas || !startingAreaId || !destinationAreaId}
              style={styles.primaryBtn}
            >
              {searching ? 'Searching...' : 'Search routes'}
            </button>
          </form>
        </section>

        <section style={styles.results}>
          {searching && <div style={styles.notice}>Loading available routes...</div>}
          {hasSearched && !searching && !error && routes.length === 0 && (
            <div style={styles.notice}>No routes were found between these areas.</div>
          )}
          {!searching && routes.map(renderRouteCard)}
        </section>
      </div>
    </div>
  );
}

export default TaxiSearchPage;

const styles = {
  page: {
    minHeight: '85vh',
    padding: '40px 20px',
    background: `linear-gradient(rgba(0, 0, 0, 0.42), rgba(0, 0, 0, 0.42)), url(${bgImage}) center/cover no-repeat`,
  },
  wrapper: {
    maxWidth: '1000px',
    margin: '0 auto',
  },
  searchCard: {
    padding: '28px',
    background: 'rgba(255, 255, 255, 0.96)',
    backdropFilter: 'blur(8px)',
    borderRadius: '16px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
    marginBottom: '24px',
  },
  title: {
    color: '#1a1a1a',
    margin: '0 0 8px',
    fontSize: '2rem',
    fontWeight: '800',
  },
  subtitle: {
    color: '#555',
    margin: '0 0 20px',
  },
  form: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '14px',
    alignItems: 'center',
  },
  input: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    background: '#fff',
  },
  primaryBtn: {
    padding: '12px',
    backgroundColor: '#FFD15C',
    color: '#1a1a1a',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
  },
  results: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  routeCard: {
    background: 'rgba(255, 255, 255, 0.97)',
    padding: '22px',
    borderRadius: '12px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.18)',
    borderLeft: '6px solid #FFD15C',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '16px',
    alignItems: 'flex-start',
    marginBottom: '16px',
  },
  routeCode: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: '#6b7280',
    letterSpacing: '0.6px',
    textTransform: 'uppercase',
  },
  routeName: {
    margin: '3px 0',
    color: '#111827',
    fontSize: '1.35rem',
  },
  routePath: {
    margin: 0,
    color: '#4b5563',
  },
  routeMeta: {
    margin: '5px 0 0',
    color: '#374151',
    fontSize: '0.9rem',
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '12px',
    marginBottom: '16px',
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
  },
  statValue: {
    display: 'block',
    color: '#111827',
    marginTop: '4px',
  },
  statSub: {
    display: 'block',
    color: '#6b7280',
    fontSize: '0.78rem',
    marginTop: '2px',
  },
  rankGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '12px',
    marginBottom: '12px',
  },
  rankName: {
    margin: '4px 0 0',
    color: '#111827',
    fontWeight: '700',
  },
  instructions: {
    color: '#374151',
    lineHeight: '1.5',
  },
  fallbackNotice: {
    background: '#e0f2fe',
    color: '#075985',
    border: '1px solid #bae6fd',
    borderRadius: '8px',
    padding: '12px',
    marginBottom: '12px',
  },
  connectingNotice: {
    background: '#fef3c7',
    color: '#92400e',
    borderRadius: '8px',
    padding: '10px',
    fontWeight: '700',
  },
  actions: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    marginTop: '16px',
  },
  saveBtn: {
    width: 'auto',
    padding: '10px 16px',
    borderRadius: '8px',
    background: '#16a34a',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '700',
  },
  secondaryBtn: {
    width: 'auto',
    padding: '10px 16px',
    borderRadius: '8px',
    background: '#111827',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '700',
  },
  notice: {
    background: 'rgba(255, 255, 255, 0.96)',
    borderRadius: '12px',
    padding: '20px',
    color: '#374151',
    boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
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
