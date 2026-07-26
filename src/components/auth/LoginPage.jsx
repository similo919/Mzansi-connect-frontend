import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, loginUser } from '../../api/authApi';
import { setAuthSession } from '../../auth/session';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await loginUser(formData.email.trim().toLowerCase(), formData.password);
      const user = await getCurrentUser();
      const roles = user?.roles || [];

      setAuthSession({
        token: localStorage.getItem('accessToken'),
        roles,
        user,
      });

      navigate(roles.includes('ROLE_ADMIN') ? '/admin' : '/app', { replace: true });
    } catch (loginError) {
      setError(loginError.message || 'Login failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.outerContainer}>
      <div style={styles.card}>
        <div style={styles.leftSection}>
          <div style={styles.brandTop}>Mzansi Connect</div>
          <div style={styles.headerBox}>
            <h2 style={styles.title}>Welcome back</h2>
            <p style={styles.subtitle}>Sign in with your Mzansi Connect account</p>
          </div>

          {error && <div style={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit} style={styles.form}>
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
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                )}
              </div>
            </div>

            <button type="submit" disabled={submitting} style={styles.submitBtn}>
              {submitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div style={styles.footerText}>
            Don't have an account? <Link to="/register" style={styles.link}>Sign up</Link>
          </div>
        </div>

        <div style={styles.rightSection}>
          <div style={styles.imageOverlayContent}>
            <h3 style={styles.imageTitle}>Navigating Mzansi Together</h3>
            <p style={styles.imageSubtitle}>Access transit routes, fares, reviews, and commuter support.</p>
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
  error: {
    background: '#fee2e2',
    color: '#991b1b',
    borderRadius: '8px',
    padding: '10px',
    marginBottom: '14px',
    fontSize: '0.85rem',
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
  },
  passwordContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  passwordInput: {
    width: '100%',
    padding: '12px 70px 12px 16px',
    borderRadius: '12px',
    border: '1px solid #e1e4e8',
    background: '#f8fafc',
    fontSize: '0.95rem',
    outline: 'none',
  },
  toggleBtn: {
    position: 'absolute',
    right: '10px',
    width: 'auto',
    margin: 0,
    background: 'transparent',
    border: 'none',
    color: '#444',
    cursor: 'pointer',
    padding: '4px',
    fontWeight: '600',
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
    opacity: 1,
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
