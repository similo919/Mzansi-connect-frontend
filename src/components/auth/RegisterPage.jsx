import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Registration submitted:', formData);
    
    // Set authentication flags for protected layout access
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userRole', 'user');
    
    navigate('/app/search'); // Directs newly registered user inside the protected app layout
  };

  return (
    <div style={styles.outerContainer}>
      <div style={styles.card}>
        <div style={styles.leftSection}>
          <div style={styles.brandTop}>Mzansi Connect</div>
          <div style={styles.headerBox}>
            <h2 style={styles.title}>Create an account</h2>
            <p style={styles.subtitle}>Join the commuter network and start exploring routes</p>
          </div>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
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
                value={formData.email}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>
              <div style={styles.passwordContainer}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  style={styles.passwordInput}
                  required
                />
                {formData.password.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={styles.toggleBtn}
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </button>
                )}
              </div>
            </div>

            <button type="submit" style={styles.submitBtn}>Sign up</button>
          </form>

          <div style={styles.footerText}>
            Already have an account? <Link to="/login" style={styles.link}>Sign in</Link>
          </div>
        </div>

        <div style={styles.rightSection}>
          <div style={styles.imageOverlayContent}>
            <h3 style={styles.imageTitle}>Navigating Mzansi Together</h3>
            <p style={styles.imageSubtitle}>Access your transit routes, reviews, and commuter network.</p>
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
    marginTop: '15px',
    marginBottom: '15px',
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
    gap: '14px',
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
  passwordContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  passwordInput: {
    width: '100%',
    padding: '12px 45px 12px 16px',
    borderRadius: '12px',
    border: '1px solid #e1e4e8',
    background: '#f8fafc',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'all 0.2s',
  },
  toggleBtn: {
    position: 'absolute',
    right: '12px',
    background: 'transparent',
    border: 'none',
    color: '#666',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4px',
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
    marginTop: '15px',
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