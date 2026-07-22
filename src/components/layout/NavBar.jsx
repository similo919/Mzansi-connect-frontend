import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <Link to="/" style={styles.logoLink}>Mzansi Connect</Link>
      </div>
      <div style={styles.navLinks}>
        <Link to="/" style={styles.navLink}>Home</Link>
        <Link to="/search" style={styles.navLink}>Search</Link>
        <Link to="/reviews" style={styles.navLink}>Reviews</Link>
        <Link to="/safety" style={styles.navLink}>Safety</Link>
        <Link to="/profile" style={styles.navLink}>Profile</Link>
        <Link to="/support" style={styles.navLink}>Support</Link>
      </div>
      <div style={styles.authLinks}>
        <Link to="/login" style={styles.loginBtn}>Login</Link>
        <Link to="/register" style={styles.registerBtn}>Register</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 40px',
    backgroundColor: '#1f2937',
    color: '#ffffff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  logo: {
    fontSize: '1.25rem',
    fontWeight: '800',
  },
  logoLink: {
    color: '#ffffff',
    textDecoration: 'none',
  },
  navLinks: {
    display: 'flex',
    gap: '24px',
  },
  navLink: {
    color: '#d1d5db',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.95rem',
  },
  authLinks: {
    display: 'flex',
    gap: '12px',
  },
  loginBtn: {
    padding: '8px 16px',
    backgroundColor: '#374151',
    color: '#ffffff',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
  },
  registerBtn: {
    padding: '8px 16px',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
  },
};