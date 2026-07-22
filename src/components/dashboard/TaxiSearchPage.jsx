import React from 'react';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

function TaxiSearchPage() {
  return (
    <div style={{ 
      padding: '50px', 
      textAlign: 'center', 
      background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bgImage}) center/cover no-repeat`, 
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ maxWidth: '600px', width: '100%', margin: '0 auto', padding: '30px', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(8px)', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
        <h1 style={{ color: '#333', marginBottom: '8px' }}>Taxi Route Search</h1>
        <p style={{ color: '#666', marginBottom: '20px' }}>Find your affordable route today.</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <select style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', background: '#fff' }}>
            <option>Select Departure (From)</option>
            <option value="boksburg">Boksburg</option>
            <option value="johannesburg">Johannesburg</option>
          </select>
          
          <select style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', background: '#fff' }}>
            <option>Select Destination (To)</option>
            <option value="johannesburg">Johannesburg</option>
            <option value="boksburg">Boksburg</option>
          </select>
          
          <button style={{ padding: '12px', backgroundColor: '#FFD15C', color: '#1a1a1a', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>
            Find Route
          </button>
        </div>
      </div>
    </div>
  );
}
export default TaxiSearchPage;