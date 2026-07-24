import React, { useState } from 'react';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

export default function SupportPage() {
  const [ticketData, setTicketData] = useState({ issueType: 'Fare Dispute', description: '' });
  const [routeData, setRouteData] = useState({ departure: '', destination: '', taxiRank: '', estimatedFare: '' });
  
  const [ticketSubmitted, setTicketSubmitted] = useState(false);
  const [routeSubmitted, setRouteSubmitted] = useState(false);

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    console.log('Support Ticket Submitted:', ticketData);
    setTicketSubmitted(true);
    setTicketData({ issueType: 'Fare Dispute', description: '' });
    setTimeout(() => setTicketSubmitted(false), 4000);
  };

  const handleRouteSubmit = (e) => {
    e.preventDefault();
    console.log('New Route Suggestion Submitted for Admin Approval:', routeData);
    
    // Save to local storage mock for admin dashboard handling
    const existingRoutes = JSON.parse(localStorage.getItem('suggestedRoutes') || '[]');
    localStorage.setItem('suggestedRoutes', JSON.stringify([...existingRoutes, routeData]));

    setRouteSubmitted(true);
    setRouteData({ departure: '', destination: '', taxiRank: '', estimatedFare: '' });
    setTimeout(() => setRouteSubmitted(false), 4000);
  };

  return (
    <div style={styles.outerContainer}>
      <div style={styles.wrapper}>
        
        {/* Support Ticket Section */}
        <div style={styles.card}>
          <h2 style={styles.title}>Contact & Support</h2>
          {ticketSubmitted && <div style={styles.successMsg}>Support ticket submitted successfully!</div>}
          <form onSubmit={handleTicketSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Issue Type</label>
              <select
                value={ticketData.issueType}
                onChange={(e) => setTicketData({ ...ticketData, issueType: e.target.value })}
                style={styles.input}
              >
                <option value="Fare Dispute">Fare Dispute</option>
                <option value="Driver Conduct">Driver Conduct</option>
                <option value="App Bug">App Bug / Technical Issue</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Describe Your Issue</label>
              <textarea
                rows="4"
                placeholder="Provide details about your dispute or problem..."
                value={ticketData.description}
                onChange={(e) => setTicketData({ ...ticketData, description: e.target.value })}
                style={styles.textarea}
                required
              />
            </div>

            <button type="submit" style={styles.submitBtn}>Submit Ticket</button>
          </form>
        </div>

        {/* Suggest a New Route Section */}
        <div style={styles.card}>
          <h2 style={styles.title}>Suggest a New Route</h2>
          <p style={styles.subtitle}>Missing a taxi route? Submit it here for admin review and addition.</p>
          {routeSubmitted && <div style={styles.successMsg}>Route suggestion submitted to admin successfully!</div>}
          <form onSubmit={handleRouteSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Departure Point</label>
              <input
                type="text"
                placeholder="e.g. Boksburg Taxi Rank"
                value={routeData.departure}
                onChange={(e) => setRouteData({ ...routeData, departure: e.target.value })}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Destination</label>
              <input
                type="text"
                placeholder="e.g. Germiston Station"
                value={routeData.destination}
                onChange={(e) => setRouteData({ ...routeData, destination: e.target.value })}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Main Taxi Rank</label>
              <input
                type="text"
                placeholder="e.g. MTN Rank, Johannesburg"
                value={routeData.taxiRank}
                onChange={(e) => setRouteData({ ...routeData, taxiRank: e.target.value })}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Estimated Fare (R)</label>
              <input
                type="text"
                placeholder="e.g. R25"
                value={routeData.estimatedFare}
                onChange={(e) => setRouteData({ ...routeData, estimatedFare: e.target.value })}
                style={styles.input}
                required
              />
            </div>

            <button type="submit" style={styles.routeBtn}>Submit Route for Review</button>
          </form>
        </div>

      </div>
    </div>
  );
}

const styles = {
  outerContainer: {
    minHeight: '85vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bgImage}) center/cover no-repeat`,
    padding: '30px 20px',
  },
  wrapper: {
    display: 'flex',
    gap: '30px',
    maxWidth: '1000px',
    width: '100%',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  card: {
    flex: '1',
    minWidth: '320px',
    background: '#ffffff',
    padding: '35px',
    borderRadius: '24px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '0.85rem',
    color: '#666',
    marginBottom: '16px',
  },
  successMsg: {
    background: '#d1fae5',
    color: '#065f46',
    padding: '10px',
    borderRadius: '8px',
    fontSize: '0.85rem',
    marginBottom: '14px',
    textAlign: 'center',
    fontWeight: '600',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    marginTop: '15px',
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
  routeBtn: {
    marginTop: '10px',
    padding: '12px',
    borderRadius: '10px',
    border: 'none',
    background: '#1a1a1a',
    color: '#ffffff',
    fontSize: '0.95rem',
    fontWeight: '700',
    cursor: 'pointer',
  },
};