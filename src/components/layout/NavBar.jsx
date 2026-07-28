import { NavLink, useNavigate } from 'react-router-dom';
import { clearAuthSession, hasRole, isAuthenticated } from '../../auth/session';

export default function NavBar() {
  const navigate = useNavigate();
  const authenticated = isAuthenticated();
  const admin = hasRole('ROLE_ADMIN');

  const handleLogout = () => {
    clearAuthSession();
    navigate('/login');
  };

  const handleProtectedNavigation = (event) => {
    if (!authenticated) {
      event.preventDefault();
      navigate('/login');
    }
  };

  const getLinkStyle = ({ isActive }) => ({
    color: isActive ? '#FFD15C' : '#ffffff',
    textDecoration: 'none',
    fontWeight: isActive ? '700' : '500',
    fontSize: '0.95rem',
    transition: 'color 0.2s',
    borderBottom: isActive ? '2px solid #FFD15C' : '2px solid transparent',
    paddingBottom: '4px',
  });

  return (
    <nav style={styles.nav}>
      <div style={styles.brand} onClick={() => navigate('/app')}>
        Mzansi Connect
      </div>

      <div style={styles.navLinks}>
        <NavLink to="/app" end style={getLinkStyle}>Home</NavLink>
        <NavLink to="/app/search" onClick={handleProtectedNavigation} style={getLinkStyle}>Search</NavLink>
        <NavLink to="/app/reviews" onClick={handleProtectedNavigation} style={getLinkStyle}>Reviews</NavLink>
        <NavLink to="/app/safety" onClick={handleProtectedNavigation} style={getLinkStyle}>Safety</NavLink>
        {authenticated && <NavLink to="/app/profile" style={getLinkStyle}>Profile</NavLink>}
        <NavLink to="/app/support" onClick={handleProtectedNavigation} style={getLinkStyle}>Support</NavLink>
        {admin && <NavLink to="/admin" style={getLinkStyle}>Admin</NavLink>}
      </div>

      <div style={styles.authContainer}>
        {!authenticated ? (
          <>
            <button onClick={() => navigate('/login')} style={styles.loginBtn}>Login</button>
            <button onClick={() => navigate('/register')} style={styles.registerBtn}>Register</button>
          </>
        ) : (
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        )}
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
    background: '#1a1a1a',
    color: '#fff',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    gap: '24px',
    flexWrap: 'wrap',
  },
  brand: {
    fontSize: '1.2rem',
    fontWeight: '800',
    cursor: 'pointer',
    color: '#FFD15C',
  },
  navLinks: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  authContainer: {
    display: 'flex',
    gap: '12px',
  },
  loginBtn: {
    padding: '8px 18px',
    borderRadius: '8px',
    background: 'transparent',
    border: '1px solid #fff',
    color: '#fff',
    fontWeight: '600',
    cursor: 'pointer',
  },
  registerBtn: {
    padding: '8px 18px',
    borderRadius: '8px',
    background: '#3b82f6',
    border: 'none',
    color: '#fff',
    fontWeight: '600',
    cursor: 'pointer',
  },
  logoutBtn: {
    padding: '8px 18px',
    borderRadius: '8px',
    background: '#ef4444',
    border: 'none',
    color: '#fff',
    fontWeight: '600',
    cursor: 'pointer',
  },
};
