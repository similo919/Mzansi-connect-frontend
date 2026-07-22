import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// Import your new background image
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Register submitted:', formData);
  };

  return (
    <div style={styles.outerContainer}>
      <div style={styles.card}>
        {/* Left Side: Form Section */}
        <div style={styles.leftSection}>
          <div style={styles.brandTop}>Mzansi Connect</div>
          <div style={styles.headerBox}>
            <h2 style={styles.title}>Create an account</h2>
            <p style={styles.subtitle}>Sign up and get started today</p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Full name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Amahle Qubeka"
                value={formData.fullName}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                name="email"
                placeholder="amelielaurent7622@gmail.com"
                value={formData.email}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                name="password"
                placeholder="••••••••••••"
                value={formData.password}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>

            <button type="submit" style={styles.submitBtn}>Submit</button>
          </form>

          <div style={styles.footerText}>
            Already have an account? <Link to="/login" style={styles.link}>Sign in</Link>
          </div>
        </div>

        {/* Right Side: Image Showcase */}
        <div style={styles.rightSection}>
          <div style={styles.imageOverlayContent}>
            <h3 style={styles.imageTitle}>Navigating Mzansi Together</h3>
            <p style={styles.imageSubtitle}>Your community-driven taxi route and transport network.</p>
          </div>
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
    padding: '20px',
  },
  card: {
    display: 'flex',
    width: '900px',
    maxWidth: '100%',
    background: '#ffffff',
    borderRadius: '24px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
    overflow: 'hidden',
  },
  leftSection: {
    flex: '1',
    padding: '40px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFDF5 100%)',
  },
  brandTop: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: '#999',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  headerBox: {
    marginTop: '20px',
    marginBottom: '20px',
  },
  title: {
    fontSize: '1.8rem',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '6px',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: '#666',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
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
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid #e1e4e8',
    background: '#f8fafc',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'all 0.2s',
  },
  submitBtn: {
    marginTop: '10px',
    padding: '14px',
    borderRadius: '12px',
    border: 'none',
    background: '#FFD15C', 
    color: '#1a1a1a',
    fontSize: '1rem',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(255, 209, 92, 0.4)',
    transition: 'transform 0.1s ease',
  },
  footerText: {
    marginTop: '20px',
    fontSize: '0.85rem',
    color: '#666',
    textAlign: 'center',
  },
  link: {
    color: '#1a1a1a',
    fontWeight: '650',
    textDecoration: 'underline',
  },
  rightSection: {
    flex: '1.1',
    position: 'relative',
    background: `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url(${bgImage}) center/cover no-repeat`,
    display: 'flex',
    alignItems: 'flex-end',
    padding: '40px',
  },
  imageOverlayContent: {
    background: 'rgba(0, 0, 0, 0.65)',
    backdropFilter: 'blur(6px)',
    padding: '24px',
    borderRadius: '16px',
    width: '100%',
    color: '#fff',
  },
  imageTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    marginBottom: '6px',
  },
  imageSubtitle: {
    fontSize: '0.85rem',
    color: '#ddd',
    lineHeight: '1.4',
  },
};