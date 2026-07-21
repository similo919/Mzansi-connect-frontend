import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ backgroundColor: '#1f2937', color: 'white', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Mzansi Connect</Link>
      </div>
      
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Search</Link>
        <Link to="/reviews" style={{ color: 'white', textDecoration: 'none' }}>Reviews</Link>
        <Link to="/profile" style={{ color: 'white', textDecoration: 'none' }}>Profile</Link>
        <Link to="/support" style={{ color: 'white', textDecoration: 'none' }}>Support</Link>
      </div>

      <div style={{ display: 'flex', gap: '15px' }}>
        <Link to="/login" style={{ backgroundColor: '#374151', color: 'white', padding: '6px 12px', borderRadius: '4px', textDecoration: 'none' }}>Login</Link>
        <Link to="/register" style={{ backgroundColor: '#2563eb', color: 'white', padding: '6px 12px', borderRadius: '4px', textDecoration: 'none' }}>Register</Link>
      </div>
    </nav>
  );
}