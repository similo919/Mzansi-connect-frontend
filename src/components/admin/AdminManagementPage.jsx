import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/client';
import { fetchAreas, fetchCurrentFare } from '../../api/routeApi';
import { hasRole } from '../../auth/session';
import { collectionFromResponse, formatFare } from '../../utils/routeDisplay';

const statuses = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];
const priorities = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];

const emptyRouteForm = {
  routeName: '',
  routeCode: '',
  startingAreaId: '',
  destinationAreaId: '',
  routeType: 'DIRECT',
  estimatedDurationMinutes: '',
  estimatedWaitingMinutes: '',
  operatingHours: '',
  taxiSign: '',
  boardingInstructions: '',
  dropOffInstructions: '',
  travelNotes: '',
  active: 'true',
};

const emptyFareForm = {
  routeId: '',
  fareId: '',
  amount: '',
  currency: 'ZAR',
  fareType: 'STANDARD',
  effectiveFrom: '',
};

function humanize(value) {
  return String(value || '').replace(/_/g, ' ').toLowerCase().replace(/^\w/, (char) => char.toUpperCase());
}

function routeIdOf(route) {
  return route.routeId || route.id;
}

function isRouteActive(route) {
  if (route.active !== undefined) return route.active !== false;
  if (route.enabled !== undefined) return route.enabled !== false;
  if (route.status) return !['INACTIVE', 'DISABLED', 'ARCHIVED'].includes(String(route.status).toUpperCase());
  return true;
}

function routeAreaName(area, fallback) {
  return area?.name || fallback || 'Not set';
}

function toNumberOrNull(value) {
  if (value === '' || value === null || value === undefined) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function isSuggestionTicket(ticket) {
  const subject = String(ticket.subject || '').toLowerCase();
  return subject.startsWith('suggested route:') || subject.startsWith('suggested fare:');
}

function ticketStatusLabel(ticket) {
  if (isSuggestionTicket(ticket)) {
    if (ticket.status === 'RESOLVED') return 'Approved';
    if (ticket.status === 'CLOSED') return 'Declined';
  }

  return humanize(ticket.status || 'OPEN');
}

function AdminManagementPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('support');
  const [supportTickets, setSupportTickets] = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(true);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [loadingRoutes, setLoadingRoutes] = useState(true);
  const [error, setError] = useState('');

  const [areas, setAreas] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [routeFilter, setRouteFilter] = useState('all');
  const [routeForm, setRouteForm] = useState(emptyRouteForm);
  const [editingRouteId, setEditingRouteId] = useState(null);
  const [routeSubmitting, setRouteSubmitting] = useState(false);
  const [fareForm, setFareForm] = useState(emptyFareForm);
  const [fareSubmitting, setFareSubmitting] = useState(false);

  const [reviews, setReviews] = useState([]);

  const [users, setUsers] = useState([
    { id: 1, username: 'Amahle', email: 'amahle@example.com', role: 'ROLE_ADMIN' },
    { id: 2, username: 'Sipho', email: 'sipho@example.com', role: 'ROLE_USER' },
  ]);

  const visibleRoutes = useMemo(() => routes.filter((route) => {
    if (routeFilter === 'active') return isRouteActive(route);
    if (routeFilter === 'inactive') return !isRouteActive(route);
    return true;
  }), [routeFilter, routes]);

  const activeRouteCount = routes.filter(isRouteActive).length;
  const inactiveRouteCount = routes.length - activeRouteCount;

  const loadRoutes = async ({ showLoading = true } = {}) => {
    if (showLoading) setLoadingRoutes(true);
    setError('');

    try {
      let response;
      try {
        response = await api.get('/admin/routes', {
          params: { page: 0, size: 200, includeInactive: true },
        });
      } catch {
        response = await api.get('/routes', {
          params: { page: 0, size: 200, includeInactive: true },
        });
      }

      const routeList = collectionFromResponse(response.data);
      const routesWithFares = await Promise.all(routeList.map(async (route) => {
        if (route.currentFare) return route;
        const routeId = routeIdOf(route);
        if (!routeId) return route;

        try {
          const currentFare = await fetchCurrentFare(routeId);
          return { ...route, currentFare };
        } catch {
          return route;
        }
      }));

      setRoutes(routesWithFares);
    } catch (routeError) {
      setError(routeError.response?.data?.message || routeError.message || 'Could not load routes.');
    } finally {
      setLoadingRoutes(false);
    }
  };

  useEffect(() => {
    if (!hasRole('ROLE_ADMIN')) {
      navigate('/login', { replace: true });
      return;
    }

    let active = true;

    async function fetchSupportTickets() {
      try {
        const response = await api.get('/admin/support-tickets');
        if (active) {
          setSupportTickets(collectionFromResponse(response.data));
        }
      } catch (ticketError) {
        if (active) {
          if (ticketError.response?.status === 403) {
            setError('You are not authorized to manage support tickets.');
          } else {
            setError(ticketError.response?.data?.message || 'Could not load support tickets.');
          }
        }
      } finally {
        if (active) {
          setLoadingTickets(false);
        }
      }
    }

    async function fetchReviews() {
      try {
        const response = await api.get('/admin/reviews', {
          params: { status: 'PENDING' },
        });
        if (active) {
          setReviews(collectionFromResponse(response.data));
        }
      } catch (reviewError) {
        if (active) {
          setError(reviewError.response?.data?.message || 'Could not load pending reviews.');
        }
      } finally {
        if (active) {
          setLoadingReviews(false);
        }
      }
    }

    async function fetchRouteSetup() {
      try {
        const areaList = await fetchAreas();
        if (active) {
          setAreas(areaList);
        }
      } catch (areaError) {
        if (active) {
          setError(areaError.message || 'Could not load route areas.');
        }
      }

      if (active) {
        await loadRoutes();
      }
    }

    fetchSupportTickets();
    fetchReviews();
    fetchRouteSetup();

    return () => {
      active = false;
    };
  }, [navigate]);

  const resetRouteForm = () => {
    setRouteForm(emptyRouteForm);
    setEditingRouteId(null);
  };

  const handleEditRoute = (route) => {
    const currentFare = route.currentFare || {};
    setActiveTab('routes');
    setEditingRouteId(routeIdOf(route));
    setRouteForm({
      routeName: route.routeName || '',
      routeCode: route.routeCode || '',
      startingAreaId: route.startingArea?.id || route.startingAreaId || '',
      destinationAreaId: route.destinationArea?.id || route.destinationAreaId || '',
      routeType: route.routeType || 'DIRECT',
      estimatedDurationMinutes: route.estimatedDurationMinutes ?? '',
      estimatedWaitingMinutes: route.estimatedWaitingMinutes ?? '',
      operatingHours: route.operatingHours || '',
      taxiSign: route.taxiSign || '',
      boardingInstructions: route.boardingInstructions || '',
      dropOffInstructions: route.dropOffInstructions || '',
      travelNotes: route.travelNotes || '',
      active: isRouteActive(route) ? 'true' : 'false',
    });
    setFareForm({
      routeId: routeIdOf(route) || '',
      fareId: currentFare.id || currentFare.fareId || '',
      amount: currentFare.amount ?? '',
      currency: currentFare.currency || 'ZAR',
      fareType: currentFare.fareType || 'STANDARD',
      effectiveFrom: currentFare.effectiveFrom ? String(currentFare.effectiveFrom).slice(0, 10) : '',
    });
  };

  const handleSaveRoute = async (event) => {
    event.preventDefault();
    setError('');
    setRouteSubmitting(true);

    const payload = {
      routeName: routeForm.routeName.trim(),
      routeCode: routeForm.routeCode.trim(),
      startingAreaId: Number(routeForm.startingAreaId),
      destinationAreaId: Number(routeForm.destinationAreaId),
      routeType: routeForm.routeType,
      estimatedDurationMinutes: toNumberOrNull(routeForm.estimatedDurationMinutes),
      estimatedWaitingMinutes: toNumberOrNull(routeForm.estimatedWaitingMinutes),
      operatingHours: routeForm.operatingHours.trim(),
      taxiSign: routeForm.taxiSign.trim(),
      boardingInstructions: routeForm.boardingInstructions.trim(),
      dropOffInstructions: routeForm.dropOffInstructions.trim(),
      travelNotes: routeForm.travelNotes.trim(),
      active: routeForm.active === 'true',
    };

    try {
      if (editingRouteId) {
        await api.put(`/admin/routes/${editingRouteId}`, payload);
      } else {
        await api.post('/admin/routes', payload);
      }
      resetRouteForm();
      await loadRoutes({ showLoading: false });
    } catch (routeError) {
      setError(routeError.response?.data?.message || 'Could not save route.');
    } finally {
      setRouteSubmitting(false);
    }
  };

  const handleToggleRouteActive = async (route) => {
    const routeId = routeIdOf(route);
    if (!routeId) return;

    const active = !isRouteActive(route);
    setError('');

    try {
      try {
        await api.put(`/admin/routes/${routeId}/status`, { active });
      } catch {
        await api.put(`/admin/routes/${routeId}`, { ...route, active });
      }

      setRoutes((current) => current.map((item) => (
        routeIdOf(item) === routeId ? { ...item, active } : item
      )));
    } catch (routeError) {
      setError(routeError.response?.data?.message || 'Could not update route status.');
    }
  };

  const handleSaveFare = async (event) => {
    event.preventDefault();
    setError('');
    setFareSubmitting(true);

    const payload = {
      routeId: Number(fareForm.routeId),
      amount: Number(fareForm.amount),
      currency: fareForm.currency.trim() || 'ZAR',
      fareType: fareForm.fareType.trim() || 'STANDARD',
      effectiveFrom: fareForm.effectiveFrom || null,
    };

    try {
      if (fareForm.fareId) {
        await api.put(`/admin/fares/${fareForm.fareId}`, payload);
      } else {
        await api.post('/admin/fares', payload);
      }

      setFareForm(emptyFareForm);
      await loadRoutes({ showLoading: false });
    } catch (fareError) {
      setError(fareError.response?.data?.message || 'Could not save fare.');
    } finally {
      setFareSubmitting(false);
    }
  };

  const handleModerateReview = async (id, newStatus) => {
    setError('');

    try {
      await api.put(`/admin/reviews/${id}/status`, {
        status: newStatus,
      });
      setReviews((current) => current.filter((review) => review.id !== id));
    } catch (reviewError) {
      setError(reviewError.response?.data?.message || 'Could not moderate review.');
    }
  };

  const handleToggleRole = (id) => {
    setUsers(users.map((user) => (
      user.id === id
        ? { ...user, role: user.role === 'ROLE_ADMIN' ? 'ROLE_USER' : 'ROLE_ADMIN' }
        : user
    )));
  };

  const updateTicketStatus = async (ticketId, status) => {
    setError('');

    try {
      const response = await api.put(`/admin/support-tickets/${ticketId}/status`, { status });
      setSupportTickets((current) => current.map((ticket) => (
        ticket.id === ticketId ? { ...ticket, ...response.data } : ticket
      )));
    } catch (statusError) {
      setError(statusError.response?.data?.message || 'Could not update ticket status.');
    }
  };

  const updateTicketPriority = async (ticketId, priority) => {
    setError('');

    try {
      const response = await api.put(`/admin/support-tickets/${ticketId}/priority`, { priority });
      setSupportTickets((current) => current.map((ticket) => (
        ticket.id === ticketId ? { ...ticket, ...response.data } : ticket
      )));
    } catch (priorityError) {
      setError(priorityError.response?.data?.message || 'Could not update ticket priority.');
    }
  };

  const renderRouteRow = (route) => {
    const routeId = routeIdOf(route);
    const active = isRouteActive(route);

    return (
      <tr key={routeId || route.routeCode}>
        <td style={styles.cell}>
          <strong>{route.routeName || 'Unnamed route'}</strong>
          <p style={styles.meta}>{route.routeCode || 'No route code'}</p>
        </td>
        <td style={styles.cell}>
          {routeAreaName(route.startingArea, route.startingAreaName)} to {routeAreaName(route.destinationArea, route.destinationAreaName)}
        </td>
        <td style={styles.cell}>{formatFare(route.currentFare)}</td>
        <td style={styles.cell}>
          <span style={active ? styles.activeBadge : styles.inactiveBadge}>{active ? 'Active' : 'Inactive'}</span>
        </td>
        <td style={styles.cell}>
          <div style={styles.actions}>
            <button type="button" onClick={() => handleEditRoute(route)} style={styles.primaryBtn}>Edit</button>
            <button type="button" onClick={() => handleToggleRouteActive(route)} style={active ? styles.warningBtn : styles.successBtn}>
              {active ? 'Deactivate' : 'Activate'}
            </button>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Admin Dashboard</h1>
          <p style={styles.subtitle}>Manage platform moderation, support operations, routes, and fares.</p>
        </div>
        <button type="button" onClick={() => navigate('/app')} style={styles.backBtn}>Back to app</button>
      </div>

      {error && <div style={styles.error}>{error}</div>}

      <div style={styles.tabs}>
        <button type="button" onClick={() => setActiveTab('support')} style={tabStyle(activeTab === 'support')}>
          Support Tickets
        </button>
        <button type="button" onClick={() => setActiveTab('routes')} style={tabStyle(activeTab === 'routes')}>
          Route & Fare Management
        </button>
        <button type="button" onClick={() => setActiveTab('reviews')} style={tabStyle(activeTab === 'reviews')}>
          Review Moderation
        </button>
        <button type="button" onClick={() => setActiveTab('users')} style={tabStyle(activeTab === 'users')}>
          User Management
        </button>
      </div>

      {activeTab === 'support' && (
        <section style={styles.panel}>
          <h2 style={styles.sectionTitle}>Support Ticket Management</h2>
          {loadingTickets && <p>Loading support tickets...</p>}
          {!loadingTickets && supportTickets.length === 0 && <p>No support tickets found.</p>}
          {!loadingTickets && supportTickets.map((ticket) => (
            <article key={ticket.id} style={styles.ticket}>
              <div style={styles.ticketHeader}>
                <div>
                  <strong>{ticket.subject}</strong>
                  <p style={styles.meta}>
                    {humanize(ticket.issueType)} - {ticket.user?.email || 'Unknown user'}
                  </p>
                </div>
                <span style={styles.status}>{ticketStatusLabel(ticket)}</span>
              </div>
              <p style={styles.description}>{ticket.description}</p>
              {isSuggestionTicket(ticket) && (
                <div style={styles.suggestionActions}>
                  <button type="button" onClick={() => updateTicketStatus(ticket.id, 'RESOLVED')} style={styles.successBtn}>
                    Approve suggestion
                  </button>
                  <button type="button" onClick={() => updateTicketStatus(ticket.id, 'CLOSED')} style={styles.dangerBtn}>
                    Decline suggestion
                  </button>
                </div>
              )}
              <div style={styles.ticketControls}>
                <label style={styles.label}>
                  Status
                  <select
                    value={ticket.status || 'OPEN'}
                    onChange={(event) => updateTicketStatus(ticket.id, event.target.value)}
                    style={styles.select}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>{humanize(status)}</option>
                    ))}
                  </select>
                </label>
                <label style={styles.label}>
                  Priority
                  <select
                    value={ticket.priority || 'MEDIUM'}
                    onChange={(event) => updateTicketPriority(ticket.id, event.target.value)}
                    style={styles.select}
                  >
                    {priorities.map((priority) => (
                      <option key={priority} value={priority}>{humanize(priority)}</option>
                    ))}
                  </select>
                </label>
              </div>
            </article>
          ))}
        </section>
      )}

      {activeTab === 'routes' && (
        <section style={styles.panel}>
          <div style={styles.routeHeader}>
            <div>
              <h2 style={styles.sectionTitle}>Manage Taxi Routes & Fares</h2>
              <p style={styles.meta}>{activeRouteCount} active routes, {inactiveRouteCount} inactive routes.</p>
            </div>
            <button type="button" onClick={() => loadRoutes()} style={styles.secondaryBtn}>Refresh</button>
          </div>

          <div style={styles.routeForms}>
            <form onSubmit={handleSaveRoute} style={styles.formBox}>
              <h3 style={styles.formTitle}>{editingRouteId ? 'Edit Route' : 'Add Route'}</h3>
              <div style={styles.formGrid}>
                <label style={styles.label}>
                  Route name
                  <input value={routeForm.routeName} onChange={(event) => setRouteForm({ ...routeForm, routeName: event.target.value })} style={styles.input} required />
                </label>
                <label style={styles.label}>
                  Route code
                  <input value={routeForm.routeCode} onChange={(event) => setRouteForm({ ...routeForm, routeCode: event.target.value })} style={styles.input} />
                </label>
                <label style={styles.label}>
                  Starting area
                  <select value={routeForm.startingAreaId} onChange={(event) => setRouteForm({ ...routeForm, startingAreaId: event.target.value })} style={styles.select} required>
                    <option value="">Select area</option>
                    {areas.map((area) => <option key={area.id} value={area.id}>{area.name}</option>)}
                  </select>
                </label>
                <label style={styles.label}>
                  Destination area
                  <select value={routeForm.destinationAreaId} onChange={(event) => setRouteForm({ ...routeForm, destinationAreaId: event.target.value })} style={styles.select} required>
                    <option value="">Select area</option>
                    {areas.map((area) => <option key={area.id} value={area.id}>{area.name}</option>)}
                  </select>
                </label>
                <label style={styles.label}>
                  Route type
                  <select value={routeForm.routeType} onChange={(event) => setRouteForm({ ...routeForm, routeType: event.target.value })} style={styles.select}>
                    <option value="DIRECT">Direct</option>
                    <option value="CONNECTING">Connecting</option>
                  </select>
                </label>
                <label style={styles.label}>
                  Status
                  <select value={routeForm.active} onChange={(event) => setRouteForm({ ...routeForm, active: event.target.value })} style={styles.select}>
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                  </select>
                </label>
                <label style={styles.label}>
                  Duration minutes
                  <input type="number" min="0" value={routeForm.estimatedDurationMinutes} onChange={(event) => setRouteForm({ ...routeForm, estimatedDurationMinutes: event.target.value })} style={styles.input} />
                </label>
                <label style={styles.label}>
                  Waiting minutes
                  <input type="number" min="0" value={routeForm.estimatedWaitingMinutes} onChange={(event) => setRouteForm({ ...routeForm, estimatedWaitingMinutes: event.target.value })} style={styles.input} />
                </label>
                <label style={styles.label}>
                  Operating hours
                  <input value={routeForm.operatingHours} onChange={(event) => setRouteForm({ ...routeForm, operatingHours: event.target.value })} style={styles.input} />
                </label>
                <label style={styles.label}>
                  Taxi sign
                  <input value={routeForm.taxiSign} onChange={(event) => setRouteForm({ ...routeForm, taxiSign: event.target.value })} style={styles.input} />
                </label>
              </div>
              <label style={styles.label}>
                Boarding instructions
                <textarea rows="2" value={routeForm.boardingInstructions} onChange={(event) => setRouteForm({ ...routeForm, boardingInstructions: event.target.value })} style={styles.textarea} />
              </label>
              <label style={styles.label}>
                Drop-off instructions
                <textarea rows="2" value={routeForm.dropOffInstructions} onChange={(event) => setRouteForm({ ...routeForm, dropOffInstructions: event.target.value })} style={styles.textarea} />
              </label>
              <label style={styles.label}>
                Travel notes
                <textarea rows="2" value={routeForm.travelNotes} onChange={(event) => setRouteForm({ ...routeForm, travelNotes: event.target.value })} style={styles.textarea} />
              </label>
              <div style={styles.actions}>
                <button type="submit" disabled={routeSubmitting} style={styles.successBtn}>
                  {routeSubmitting ? 'Saving...' : editingRouteId ? 'Save route changes' : 'Add route'}
                </button>
                {editingRouteId && <button type="button" onClick={resetRouteForm} style={styles.secondaryBtn}>Cancel edit</button>}
              </div>
            </form>

            <form onSubmit={handleSaveFare} style={styles.formBox}>
              <h3 style={styles.formTitle}>Edit Route Fare</h3>
              <label style={styles.label}>
                Route
                <select value={fareForm.routeId} onChange={(event) => setFareForm({ ...fareForm, routeId: event.target.value, fareId: '' })} style={styles.select} required>
                  <option value="">Select route</option>
                  {routes.map((route) => (
                    <option key={routeIdOf(route)} value={routeIdOf(route)}>{route.routeName || route.routeCode}</option>
                  ))}
                </select>
              </label>
              <div style={styles.formGrid}>
                <label style={styles.label}>
                  Amount
                  <input type="number" min="0" step="0.01" value={fareForm.amount} onChange={(event) => setFareForm({ ...fareForm, amount: event.target.value })} style={styles.input} required />
                </label>
                <label style={styles.label}>
                  Currency
                  <input value={fareForm.currency} onChange={(event) => setFareForm({ ...fareForm, currency: event.target.value.toUpperCase() })} style={styles.input} required />
                </label>
                <label style={styles.label}>
                  Fare type
                  <input value={fareForm.fareType} onChange={(event) => setFareForm({ ...fareForm, fareType: event.target.value.toUpperCase() })} style={styles.input} />
                </label>
                <label style={styles.label}>
                  Effective from
                  <input type="date" value={fareForm.effectiveFrom} onChange={(event) => setFareForm({ ...fareForm, effectiveFrom: event.target.value })} style={styles.input} />
                </label>
              </div>
              <button type="submit" disabled={fareSubmitting} style={styles.primaryBtn}>
                {fareSubmitting ? 'Saving fare...' : 'Save fare'}
              </button>
            </form>
          </div>

          <div style={styles.filterBar}>
            <button type="button" onClick={() => setRouteFilter('all')} style={filterStyle(routeFilter === 'all')}>All</button>
            <button type="button" onClick={() => setRouteFilter('active')} style={filterStyle(routeFilter === 'active')}>Active</button>
            <button type="button" onClick={() => setRouteFilter('inactive')} style={filterStyle(routeFilter === 'inactive')}>Inactive</button>
          </div>

          {loadingRoutes && <p>Loading routes...</p>}
          {!loadingRoutes && visibleRoutes.length === 0 && <p>No routes found for this filter.</p>}
          {!loadingRoutes && visibleRoutes.length > 0 && (
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHead}>
                  <th style={styles.cell}>Route</th>
                  <th style={styles.cell}>Path</th>
                  <th style={styles.cell}>Current fare</th>
                  <th style={styles.cell}>Status</th>
                  <th style={styles.cell}>Actions</th>
                </tr>
              </thead>
              <tbody>{visibleRoutes.map(renderRouteRow)}</tbody>
            </table>
          )}
        </section>
      )}

      {activeTab === 'reviews' && (
        <section style={styles.panel}>
          <h2 style={styles.sectionTitle}>Moderate Community Reviews</h2>
          {loadingReviews && <p>Loading pending reviews...</p>}
          {!loadingReviews && reviews.length === 0 && <p>No pending reviews.</p>}
          {!loadingReviews && reviews.map((review) => (
            <div key={review.id} style={styles.ticket}>
              <p><strong>@{review.user?.firstName || review.user?.email || 'Passenger'}:</strong> {review.comment}</p>
              <p style={styles.meta}>Route: <strong>{review.route?.routeName || 'Unknown route'}</strong></p>
              <p style={styles.meta}>Rating: <strong>{review.rating} / 5</strong></p>
              <p style={styles.meta}>Status: <strong>{review.status}</strong></p>
              <div style={styles.actions}>
                <button type="button" onClick={() => handleModerateReview(review.id, 'APPROVED')} style={styles.successBtn}>Approve</button>
                <button type="button" onClick={() => handleModerateReview(review.id, 'REJECTED')} style={styles.dangerBtn}>Reject</button>
              </div>
            </div>
          ))}
        </section>
      )}

      {activeTab === 'users' && (
        <section style={styles.panel}>
          <h2 style={styles.sectionTitle}>Manage User Accounts</h2>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHead}>
                <th style={styles.cell}>Username</th>
                <th style={styles.cell}>Email</th>
                <th style={styles.cell}>Role</th>
                <th style={styles.cell}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td style={styles.cell}>{user.username}</td>
                  <td style={styles.cell}>{user.email}</td>
                  <td style={styles.cell}>{user.role}</td>
                  <td style={styles.cell}>
                    <button type="button" onClick={() => handleToggleRole(user.id)} style={styles.primaryBtn}>Toggle Role</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

function tabStyle(active) {
  return {
    width: 'auto',
    padding: '10px 15px',
    background: active ? '#1e293b' : '#f1f5f9',
    color: active ? '#fff' : '#111827',
    border: 'none',
    cursor: 'pointer',
    borderRadius: '6px',
    fontWeight: '700',
  };
}

function filterStyle(active) {
  return {
    width: 'auto',
    padding: '8px 12px',
    background: active ? '#2563eb' : '#eef2f7',
    color: active ? '#fff' : '#1f2937',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '700',
  };
}

export default AdminManagementPage;

const styles = {
  page: {
    padding: '24px',
    maxWidth: '1180px',
    margin: '0 auto',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '16px',
    alignItems: 'center',
    marginBottom: '20px',
  },
  title: {
    margin: '0 0 6px',
    color: '#111827',
  },
  subtitle: {
    margin: 0,
    color: '#4b5563',
  },
  backBtn: {
    width: 'auto',
    padding: '9px 14px',
    borderRadius: '6px',
    border: 'none',
    background: '#111827',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: '700',
  },
  tabs: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    borderBottom: '2px solid #ddd',
    paddingBottom: '10px',
    flexWrap: 'wrap',
  },
  panel: {
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: '10px',
    padding: '18px',
    boxShadow: '0 8px 18px rgba(0,0,0,0.08)',
  },
  sectionTitle: {
    margin: '0 0 8px',
    color: '#111827',
    fontSize: '1.2rem',
  },
  routeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '16px',
    alignItems: 'flex-start',
    marginBottom: '14px',
  },
  routeForms: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1.6fr) minmax(280px, 0.8fr)',
    gap: '16px',
    margin: '18px 0',
  },
  formBox: {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    background: '#fbfdff',
  },
  formTitle: {
    margin: 0,
    color: '#111827',
    fontSize: '1rem',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '12px',
  },
  filterBar: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    margin: '16px 0 8px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '10px',
  },
  tableHead: {
    background: '#f8fafc',
    textAlign: 'left',
  },
  cell: {
    padding: '10px',
    border: '1px solid #ddd',
    verticalAlign: 'top',
  },
  ticket: {
    border: '1px solid #e5e7eb',
    padding: '15px',
    margin: '10px 0',
    borderRadius: '8px',
    background: '#fff',
  },
  ticketHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '12px',
  },
  status: {
    background: '#e0f2fe',
    color: '#075985',
    borderRadius: '999px',
    padding: '4px 8px',
    fontSize: '0.75rem',
    fontWeight: '700',
    whiteSpace: 'nowrap',
  },
  activeBadge: {
    background: '#dcfce7',
    color: '#166534',
    borderRadius: '999px',
    padding: '5px 9px',
    fontSize: '0.78rem',
    fontWeight: '700',
  },
  inactiveBadge: {
    background: '#fee2e2',
    color: '#991b1b',
    borderRadius: '999px',
    padding: '5px 9px',
    fontSize: '0.78rem',
    fontWeight: '700',
  },
  meta: {
    margin: '5px 0',
    color: '#6b7280',
    fontSize: '0.88rem',
  },
  description: {
    color: '#374151',
    lineHeight: '1.45',
    whiteSpace: 'pre-wrap',
  },
  ticketControls: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '12px',
    marginTop: '12px',
  },
  suggestionActions: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    margin: '12px 0',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    color: '#374151',
    fontWeight: '700',
    fontSize: '0.86rem',
  },
  input: {
    padding: '9px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    background: '#fff',
  },
  select: {
    padding: '9px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    background: '#fff',
  },
  textarea: {
    padding: '9px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    background: '#fff',
    resize: 'vertical',
  },
  actions: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    width: 'auto',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    padding: '7px 11px',
    cursor: 'pointer',
    borderRadius: '5px',
    fontWeight: '700',
  },
  secondaryBtn: {
    width: 'auto',
    background: '#4b5563',
    color: '#fff',
    border: 'none',
    padding: '7px 11px',
    cursor: 'pointer',
    borderRadius: '5px',
    fontWeight: '700',
  },
  successBtn: {
    width: 'auto',
    background: '#22c55e',
    color: '#fff',
    border: 'none',
    padding: '7px 11px',
    cursor: 'pointer',
    borderRadius: '5px',
    fontWeight: '700',
  },
  warningBtn: {
    width: 'auto',
    background: '#f59e0b',
    color: '#111827',
    border: 'none',
    padding: '7px 11px',
    cursor: 'pointer',
    borderRadius: '5px',
    fontWeight: '700',
  },
  dangerBtn: {
    width: 'auto',
    background: '#ef4444',
    color: '#fff',
    border: 'none',
    padding: '7px 11px',
    cursor: 'pointer',
    borderRadius: '5px',
    fontWeight: '700',
  },
  error: {
    background: '#fee2e2',
    color: '#991b1b',
    borderRadius: '8px',
    padding: '10px',
    marginBottom: '14px',
  },
};
