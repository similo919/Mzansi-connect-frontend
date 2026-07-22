function AdminManagementPage() {
  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>Admin Dashboard</h1>
      <p style={{ color: '#666', marginBottom: '30px' }}>Manage platform operations, ranks, and active routes.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' }}>
        <div style={{ padding: '20px', background: '#e9ecef', borderRadius: '8px' }}>
          <h3 style={{ margin: '0 0 5px 0' }}>Active Ranks</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>12</p>
        </div>
        <div style={{ padding: '20px', background: '#e9ecef', borderRadius: '8px' }}>
          <h3 style={{ margin: '0 0 5px 0' }}>Total Routes</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>45</p>
        </div>
        <div style={{ padding: '20px', background: '#e9ecef', borderRadius: '8px' }}>
          <h3 style={{ margin: '0 0 5px 0' }}>Pending Reviews</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>5</p>
        </div>
      </div>

      <section style={{ background: 'white', padding: '20px', borderRadius: '8px', marginBottom: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <h3>Manage Taxi Ranks</h3>
        <p style={{ color: '#666' }}>Add or remove major taxi ranks from the system database.</p>
        <button style={{ padding: '10px 15px', backgroundColor: '#333', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Add New Rank</button>
      </section>

      <section style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <h3>Manage Routes</h3>
        <p style={{ color: '#666' }}>Configure destination paths, pricing, and schedules.</p>
        <button style={{ padding: '10px 15px', backgroundColor: '#333', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Create New Route</button>
      </section>
    </div>
  );
}

export default AdminManagementPage;