import { useEffect, useState } from 'react';
import api from '../../api/client';
import { collectionFromResponse } from '../../utils/routeDisplay';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

const issueTypes = [
  'FARE_DISPUTE',
  'INCORRECT_ROUTE',
  'INCORRECT_TAXI_RANK',
  'SAFETY_CONCERN',
  'ACCOUNT_PROBLEM',
  'TECHNICAL_PROBLEM',
  'OTHER',
];

const emptyTicketData = {
  issueType: 'FARE_DISPUTE',
  subject: '',
  description: '',
};

const emptyRouteSuggestion = {
  startingArea: '',
  destinationArea: '',
  routeName: '',
  pickupRank: '',
  dropOffRank: '',
  estimatedFare: '',
  details: '',
};

const emptyFareSuggestion = {
  routeName: '',
  currentFare: '',
  suggestedFare: '',
  reason: '',
};

function humanize(value) {
  return String(value || '').replace(/_/g, ' ').toLowerCase().replace(/^\w/, (char) => char.toUpperCase());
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

export default function SupportPage() {
  const [ticketData, setTicketData] = useState(emptyTicketData);
  const [routeSuggestion, setRouteSuggestion] = useState(emptyRouteSuggestion);
  const [fareSuggestion, setFareSuggestion] = useState(emptyFareSuggestion);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submittingSuggestion, setSubmittingSuggestion] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const loadTickets = async ({ showLoading = true } = {}) => {
    if (showLoading) setLoading(true);
    setError('');

    try {
      const response = await api.get('/support-tickets/me');
      setTickets(collectionFromResponse(response.data));
    } catch (ticketsError) {
      setError(ticketsError.response?.data?.message || 'Could not load your support tickets.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    async function fetchTickets() {
      try {
        const response = await api.get('/support-tickets/me');
        if (active) {
          setTickets(collectionFromResponse(response.data));
        }
      } catch (ticketsError) {
        if (active) {
          setError(ticketsError.response?.data?.message || 'Could not load your support tickets.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchTickets();

    return () => {
      active = false;
    };
  }, []);

  const handleTicketSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSuccess('');
    setError('');

    try {
      await api.post('/support-tickets', {
        issueType: ticketData.issueType,
        subject: ticketData.subject.trim(),
        description: ticketData.description.trim(),
      });
      setTicketData(emptyTicketData);
      setSuccess('Support ticket submitted successfully.');
      await loadTickets({ showLoading: false });
    } catch (submitError) {
      if (submitError.response?.status === 403) {
        setError('You are not authorized to create a support ticket.');
      } else {
        setError(submitError.response?.data?.message || 'Could not submit support ticket.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleRouteSuggestionSubmit = async (event) => {
    event.preventDefault();
    setSubmittingSuggestion('route');
    setSuccess('');
    setError('');

    const subject = `Suggested route: ${routeSuggestion.startingArea.trim()} to ${routeSuggestion.destinationArea.trim()}`;
    const description = [
      `Route name: ${routeSuggestion.routeName.trim() || 'Not provided'}`,
      `Starting area: ${routeSuggestion.startingArea.trim()}`,
      `Destination area: ${routeSuggestion.destinationArea.trim()}`,
      `Pickup rank: ${routeSuggestion.pickupRank.trim() || 'Not provided'}`,
      `Drop-off rank: ${routeSuggestion.dropOffRank.trim() || 'Not provided'}`,
      `Estimated fare: ${routeSuggestion.estimatedFare.trim() || 'Not provided'}`,
      '',
      routeSuggestion.details.trim(),
    ].join('\n');

    try {
      await api.post('/support-tickets', {
        issueType: 'INCORRECT_ROUTE',
        subject,
        description,
      });
      setRouteSuggestion(emptyRouteSuggestion);
      setSuccess('Route suggestion submitted for admin review.');
      await loadTickets({ showLoading: false });
    } catch (submitError) {
      setError(submitError.response?.data?.message || 'Could not submit route suggestion.');
    } finally {
      setSubmittingSuggestion('');
    }
  };

  const handleFareSuggestionSubmit = async (event) => {
    event.preventDefault();
    setSubmittingSuggestion('fare');
    setSuccess('');
    setError('');

    const subject = `Suggested fare: ${fareSuggestion.routeName.trim()}`;
    const description = [
      `Route: ${fareSuggestion.routeName.trim()}`,
      `Current fare: ${fareSuggestion.currentFare.trim() || 'Not provided'}`,
      `Suggested fare: ${fareSuggestion.suggestedFare.trim()}`,
      '',
      fareSuggestion.reason.trim(),
    ].join('\n');

    try {
      await api.post('/support-tickets', {
        issueType: 'FARE_DISPUTE',
        subject,
        description,
      });
      setFareSuggestion(emptyFareSuggestion);
      setSuccess('Fare suggestion submitted for admin review.');
      await loadTickets({ showLoading: false });
    } catch (submitError) {
      setError(submitError.response?.data?.message || 'Could not submit fare suggestion.');
    } finally {
      setSubmittingSuggestion('');
    }
  };

  return (
    <div style={styles.outerContainer}>
      <div style={styles.wrapper}>
        <section style={styles.card}>
          <h2 style={styles.title}>Contact & Support</h2>
          <p style={styles.subtitle}>Create a ticket for fare, route, safety, account, or technical problems.</p>

          {success && <div style={styles.successMsg}>{success}</div>}
          {error && <div style={styles.errorMsg}>{error}</div>}

          <form onSubmit={handleTicketSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Issue type</label>
              <select
                value={ticketData.issueType}
                onChange={(event) => setTicketData({ ...ticketData, issueType: event.target.value })}
                style={styles.input}
              >
                {issueTypes.map((type) => (
                  <option key={type} value={type}>{humanize(type)}</option>
                ))}
              </select>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Subject</label>
              <input
                type="text"
                placeholder="Briefly describe the issue"
                value={ticketData.subject}
                onChange={(event) => setTicketData({ ...ticketData, subject: event.target.value })}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Description</label>
              <textarea
                rows="5"
                placeholder="Provide details that can help support investigate."
                value={ticketData.description}
                onChange={(event) => setTicketData({ ...ticketData, description: event.target.value })}
                style={styles.textarea}
                required
              />
            </div>

            <button type="submit" disabled={submitting} style={styles.submitBtn}>
              {submitting ? 'Submitting...' : 'Submit ticket'}
            </button>
          </form>
        </section>

        <section style={styles.card}>
          <h2 style={styles.title}>Suggest Route or Fare</h2>
          <p style={styles.subtitle}>Suggestions are sent to admins for approval or decline.</p>

          <form onSubmit={handleRouteSuggestionSubmit} style={styles.form}>
            <h3 style={styles.formTitle}>Suggested route</h3>
            <div style={styles.twoColumn}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Starting area</label>
                <input value={routeSuggestion.startingArea} onChange={(event) => setRouteSuggestion({ ...routeSuggestion, startingArea: event.target.value })} style={styles.input} required />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Destination area</label>
                <input value={routeSuggestion.destinationArea} onChange={(event) => setRouteSuggestion({ ...routeSuggestion, destinationArea: event.target.value })} style={styles.input} required />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Route name</label>
                <input value={routeSuggestion.routeName} onChange={(event) => setRouteSuggestion({ ...routeSuggestion, routeName: event.target.value })} style={styles.input} />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Estimated fare</label>
                <input value={routeSuggestion.estimatedFare} onChange={(event) => setRouteSuggestion({ ...routeSuggestion, estimatedFare: event.target.value })} style={styles.input} />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Pickup rank</label>
                <input value={routeSuggestion.pickupRank} onChange={(event) => setRouteSuggestion({ ...routeSuggestion, pickupRank: event.target.value })} style={styles.input} />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Drop-off rank</label>
                <input value={routeSuggestion.dropOffRank} onChange={(event) => setRouteSuggestion({ ...routeSuggestion, dropOffRank: event.target.value })} style={styles.input} />
              </div>
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Details</label>
              <textarea rows="4" value={routeSuggestion.details} onChange={(event) => setRouteSuggestion({ ...routeSuggestion, details: event.target.value })} style={styles.textarea} required />
            </div>
            <button type="submit" disabled={submittingSuggestion === 'route'} style={styles.submitBtn}>
              {submittingSuggestion === 'route' ? 'Submitting...' : 'Submit route suggestion'}
            </button>
          </form>

          <form onSubmit={handleFareSuggestionSubmit} style={styles.form}>
            <h3 style={styles.formTitle}>Suggested fare</h3>
            <div style={styles.twoColumn}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Route name or code</label>
                <input value={fareSuggestion.routeName} onChange={(event) => setFareSuggestion({ ...fareSuggestion, routeName: event.target.value })} style={styles.input} required />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Current fare</label>
                <input value={fareSuggestion.currentFare} onChange={(event) => setFareSuggestion({ ...fareSuggestion, currentFare: event.target.value })} style={styles.input} />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Suggested fare</label>
                <input value={fareSuggestion.suggestedFare} onChange={(event) => setFareSuggestion({ ...fareSuggestion, suggestedFare: event.target.value })} style={styles.input} required />
              </div>
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Reason</label>
              <textarea rows="4" value={fareSuggestion.reason} onChange={(event) => setFareSuggestion({ ...fareSuggestion, reason: event.target.value })} style={styles.textarea} required />
            </div>
            <button type="submit" disabled={submittingSuggestion === 'fare'} style={styles.submitBtn}>
              {submittingSuggestion === 'fare' ? 'Submitting...' : 'Submit fare suggestion'}
            </button>
          </form>
        </section>

        <section style={styles.card}>
          <h2 style={styles.title}>My Support Tickets</h2>
          {loading && <p style={styles.subtitle}>Loading tickets...</p>}
          {!loading && tickets.length === 0 && <p style={styles.subtitle}>You have not submitted any support tickets.</p>}
          {!loading && tickets.map((ticket) => (
            <article key={ticket.id} style={styles.ticket}>
              <div style={styles.ticketHeader}>
                <strong>{ticket.subject}</strong>
                <span style={isSuggestionTicket(ticket) ? styles.suggestionStatus : styles.status}>
                  {ticketStatusLabel(ticket)}
                </span>
              </div>
              <p style={styles.ticketMeta}>
                {isSuggestionTicket(ticket) ? 'Suggestion' : humanize(ticket.issueType)} - Priority: {humanize(ticket.priority || 'MEDIUM')}
              </p>
              <p style={styles.ticketDescription}>{ticket.description}</p>
              {ticket.createdAt && <p style={styles.ticketMeta}>{new Date(ticket.createdAt).toLocaleString()}</p>}
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}

const styles = {
  outerContainer: {
    minHeight: '85vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bgImage}) center/cover no-repeat`,
    padding: '30px 20px',
  },
  wrapper: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '30px',
    maxWidth: '1180px',
    width: '100%',
  },
  card: {
    background: '#ffffff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#1a1a1a',
    margin: '0 0 8px',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: '#666',
    marginBottom: '16px',
  },
  formTitle: {
    margin: '4px 0',
    color: '#111827',
    fontSize: '1rem',
  },
  successMsg: {
    background: '#d1fae5',
    color: '#065f46',
    padding: '10px',
    borderRadius: '8px',
    fontSize: '0.85rem',
    marginBottom: '14px',
    fontWeight: '600',
  },
  errorMsg: {
    background: '#fee2e2',
    color: '#991b1b',
    padding: '10px',
    borderRadius: '8px',
    fontSize: '0.85rem',
    marginBottom: '14px',
    fontWeight: '600',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    marginTop: '15px',
    borderTop: '1px solid #e5e7eb',
    paddingTop: '15px',
  },
  twoColumn: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '12px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '0.8rem',
    fontWeight: '600',
    color: '#444',
  },
  input: {
    padding: '10px 14px',
    borderRadius: '10px',
    border: '1px solid #e1e4e8',
    background: '#f8fafc',
    fontSize: '0.9rem',
    outline: 'none',
  },
  textarea: {
    padding: '10px 14px',
    borderRadius: '10px',
    border: '1px solid #e1e4e8',
    background: '#f8fafc',
    fontSize: '0.9rem',
    outline: 'none',
    resize: 'vertical',
  },
  submitBtn: {
    marginTop: '10px',
    padding: '12px',
    borderRadius: '10px',
    border: 'none',
    background: '#FFD15C',
    color: '#1a1a1a',
    fontSize: '0.95rem',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(255, 209, 92, 0.4)',
  },
  ticket: {
    borderTop: '1px solid #e5e7eb',
    padding: '14px 0',
  },
  ticketHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '12px',
    color: '#111827',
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
  suggestionStatus: {
    background: '#fef3c7',
    color: '#92400e',
    borderRadius: '999px',
    padding: '4px 8px',
    fontSize: '0.75rem',
    fontWeight: '700',
    whiteSpace: 'nowrap',
  },
  ticketMeta: {
    color: '#6b7280',
    fontSize: '0.84rem',
    margin: '6px 0',
  },
  ticketDescription: {
    color: '#374151',
    margin: '8px 0',
    lineHeight: '1.45',
    whiteSpace: 'pre-wrap',
  },
};
