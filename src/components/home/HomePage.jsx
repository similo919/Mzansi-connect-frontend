function HomePage() {
  return (
    <div style={{ padding: '60px 20px', textAlign: 'center', backgroundColor: '#f9f9fb', minHeight: '80vh' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto', background: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <h1 style={{ color: '#333', fontSize: '2.5rem', marginBottom: '20px' }}>Welcome to Mzansi Connect</h1>
        <p style={{ color: '#666', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '30px' }}>
          Your reliable platform for navigating taxi routes, checking fare information, and reading community-driven reviews across South African ranks. Travel smarter, safer, and faster.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
          <a href="/dashboard" style={{ padding: '12px 24px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>Find a Route</a>
          <a href="/register" style={{ padding: '12px 24px', backgroundColor: '#28a745', color: 'white', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>Get Started</a>
        </div>
      </div>
    </div>
  );
}

export default HomePage;