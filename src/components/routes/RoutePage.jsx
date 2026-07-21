import React from 'react';

function RoutePage() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '40px', marginBottom: '30px' }}>Taxi Route Search</h1>
      
      {/* Search inputs styled directly for a quick fix */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <input style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} type="text" placeholder="From (Start Area)" />
        <input style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} type="text" placeholder="To (Destination Area)" />
        <button style={{ padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>Find Route</button>
      </div>
    </div>
  );
}

export default RoutePage;