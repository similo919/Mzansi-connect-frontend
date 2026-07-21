import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      padding: '20px 40px', 
      backgroundColor: '#333', 
      color: 'white' 
    }}>
      
      {/* LEFT SIDE: Brand + Login/Register */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.2rem', whiteSpace: 'nowrap' }}>
          Mzansi Connect
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
          <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Register</Link>
        </div>
      </div>

      {/* RIGHT SIDE: Public Navigation Links (Admin hidden) */}
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Search</Link>
        <Link to="/reviews" style={{ color: 'white', textDecoration: 'none' }}>Reviews</Link>
      </div>
      
    </nav>
  );
}

export default Navbar;