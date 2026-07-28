import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/client';
import { hasRole } from '../../auth/session';
import { collectionFromResponse } from '../../utils/routeDisplay';

const statuses = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];
const priorities = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];

function humanize(value) {
  return String(value || '').replace(/_/g, ' ').toLowerCase().replace(/^\w/, (char) => char.toUpperCase());
}

function AdminManagementPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('support');
  const [supportTickets, setSupportTickets] = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(true);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [error, setError] = useState('');

  const [routes, setRoutes] = useState([
    { id: 1, origin: 'Boksburg', destination: 'Johannesburg', fare: 'Managed through Fare entity' },
    { id: 2, origin: 'Rank', destination: 'Sandton', fare: 'Managed through Fare entity' },
  ]);

  const [reviews, setReviews] = useState([]);

  const [users, setUsers] = useState([
    { id: 1, username: 'Amahle', email: 'amahle@example.com', role: 'ROLE_ADMIN' },
    { id: 2, username: 'Sipho', email: 'sipho@example.com', role: 'ROLE_USER' },
  ]);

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

    fetchSupportTickets();
    fetchReviews();

    return () => {
      active = false;
    };
  }, [navigate]);

  const handleDeleteRoute = (id) => {
    setRoutes(routes.filter((route) => route.id !== id));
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

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Admin Dashboard</h1>
          <p style={styles.subtitle}>Manage platform moderation and support operations.</p>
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
                <span style={styles.status}>{humanize(ticket.status || 'OPEN')}</span>
              </div>
              <p style={styles.description}>{ticket.description}</p>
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
          <h2 style={styles.sectionTitle}>Manage Taxi Routes & Fares</h2>
          <p style={styles.meta}>Route fare display should come from the Fare entity, not a price stored on Route.</p>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHead}>
                <th style={styles.cell}>Origin</th>
                <th style={styles.cell}>Destination</th>
                <th style={styles.cell}>Fare</th>
                <th style={styles.cell}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((route) => (
                <tr key={route.id}>
                  <td style={styles.cell}>{route.origin}</td>
                  <td style={styles.cell}>{route.destination}</td>
                  <td style={styles.cell}>{route.fare}</td>
                  <td style={styles.cell}>
                    <button type="button" onClick={() => handleDeleteRoute(route.id)} style={styles.dangerBtn}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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

export default AdminManagementPage;

const styles = {
  page: {
    padding: '24px',
    maxWidth: '1050px',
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
    margin: '0 0 14px',
    color: '#111827',
    fontSize: '1.2rem',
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
  meta: {
    margin: '5px 0',
    color: '#6b7280',
    fontSize: '0.88rem',
  },
  description: {
    color: '#374151',
    lineHeight: '1.45',
  },
  ticketControls: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '12px',
    marginTop: '12px',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    color: '#374151',
    fontWeight: '700',
    fontSize: '0.86rem',
  },
  select: {
    padding: '9px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    background: '#fff',
  },
  actions: {
    display: 'flex',
    gap: '10px',
  },
  primaryBtn: {
    width: 'auto',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    padding: '7px 11px',
    cursor: 'pointer',
    borderRadius: '5px',
  },
  successBtn: {
    width: 'auto',
    background: '#22c55e',
    color: '#fff',
    border: 'none',
    padding: '7px 11px',
    cursor: 'pointer',
    borderRadius: '5px',
  },
  dangerBtn: {
    width: 'auto',
    background: '#ef4444',
    color: '#fff',
    border: 'none',
    padding: '7px 11px',
    cursor: 'pointer',
    borderRadius: '5px',
  },
  error: {
    background: '#fee2e2',
    color: '#991b1b',
    borderRadius: '8px',
    padding: '10px',
    marginBottom: '14px',
  },
};
