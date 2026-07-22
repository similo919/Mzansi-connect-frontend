import React from 'react';
import { Link } from 'react-router-dom';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

export default function HomePage() {
  return (
    <div style={styles.pageWrapper}>
      {/* Hero Section */}
      <div style={styles.heroContainer}>
        <div style={styles.card}>
          <h1 style={styles.title}>Welcome to Mzansi Connect</h1>
          <p style={styles.subtitle}>
            Your reliable platform for navigating taxi routes, checking fare information, and reading community-driven reviews across South African ranks. Travel smarter, safer, and faster.
          </p>
          <div style={styles.heroActions}>
            <Link to="/search" style={styles.primaryBtn}>Find a Route</Link>
            <Link to="/reviews" style={styles.secondaryBtn}>Read Reviews</Link>
          </div>
        </div>
      </div>

      {/* "What You Can Find Here" Section (Inspired by your image) */}
      <div style={styles.infoSection}>
        <h2 style={styles.sectionHeading}>What You Can Find Here:</h2>
        
        <div style={styles.gridContainer}>
          {/* Column 1: Essential Information */}
          <div style={styles.infoBox}>
            <h3 style={styles.boxTitle}>Essential Information for Commuters</h3>
            <ul style={styles.list}>
              <li><strong>Taxi Rank Locations & Search:</strong> Use our <Link to="/search" style={styles.inlineLink}>Search</Link> page to discover where routes and ranks are.</li>
              <li><strong>Safety Tips:</strong> Learn how to stay safe while commuting across Gauteng networks.</li>
              <li><strong>Directions:</strong> Get clear guidance to your destination.</li>
            </ul>
            <Link to="/search" style={styles.cardBtn}>Explore Search</Link>
          </div>

          {/* Column 2: Community & Support */}
          <div style={styles.infoBox}>
            <h3 style={styles.boxTitle}>Help us improve & connect</h3>
            <ul style={styles.list}>
              <li><strong>Community Reviews:</strong> Read and post feedback on your trips via our <Link to="/reviews" style={styles.inlineLink}>Reviews</Link> page.</li>
              <li><strong>Personal Profile:</strong> Track your saved routes and past feedback on your <Link to="/profile" style={styles.inlineLink}>Profile</Link> page.</li>
              <li><strong>Support & Disputes:</strong> Raise queries or report issues easily through our <Link to="/support" style={styles.inlineLink}>Support</Link> page.</li>
            </ul>
            <Link to="/reviews" style={styles.cardBtnSecondary}>Join the Discussion</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageWrapper: {
    minHeight: '85vh',
    background: '#f8fafc',
  },
  heroContainer: {
    minHeight: '75vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bgImage}) center/cover no-repeat`,
    padding: '40px 20px',
  },
  card: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(8px)',
    padding: '50px 40px',
    borderRadius: '24px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
    maxWidth: '750px',
    width: '100%',
    textAlign: 'center',
  },
  title: {
    fontSize: '2.4rem',
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: '16px',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '30px',
  },
  heroActions: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
  },
  primaryBtn: {
    padding: '12px 24px',
    background: '#FFD15C',
    color: '#1a1a1a',
    borderRadius: '12px',
    fontWeight: '700',
    textDecoration: 'none',
    boxShadow: '0 4px 12px rgba(255, 209, 92, 0.4)',
  },
  secondaryBtn: {
    padding: '12px 24px',
    background: '#1f2937',
    color: '#ffffff',
    borderRadius: '12px',
    fontWeight: '700',
    textDecoration: 'none',
  },
  infoSection: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '70px 20px',
  },
  sectionHeading: {
    textAlign: 'center',
    fontSize: '2rem',
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: '40px',
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
  },
  infoBox: {
    background: '#ffffff',
    padding: '35px 30px',
    borderRadius: '16px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    border: '1px solid #e5e7eb',
  },
  boxTitle: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '16px',
  },
  list: {
    paddingLeft: '20px',
    color: '#4b5563',
    lineHeight: '1.7',
    marginBottom: '25px',
    fontSize: '0.95rem',
  },
  inlineLink: {
    color: '#2563eb',
    fontWeight: '600',
    textDecoration: 'underline',
  },
  cardBtn: {
    display: 'inline-block',
    textAlign: 'center',
    padding: '12px',
    background: '#0284c7',
    color: '#fff',
    borderRadius: '10px',
    fontWeight: '700',
    textDecoration: 'none',
    transition: 'background 0.2s',
  },
  cardBtnSecondary: {
    display: 'inline-block',
    textAlign: 'center',
    padding: '12px',
    background: '#0284c7',
    color: '#fff',
    borderRadius: '10px',
    fontWeight: '700',
    textDecoration: 'none',
    transition: 'background 0.2s',
  },
};