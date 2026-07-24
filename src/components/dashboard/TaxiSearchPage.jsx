import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

function TaxiSearchPage() {
  const [departure, setDeparture] = useState('');
  const [destination, setDestination] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!departure || departure.includes('Select') || !destination || destination.includes('Select')) {
      alert('Please select both a departure and destination!');
      return;
    }
    
    // Updated to use the nested protected /app/routes path
    navigate('/app/routes', { state: { departure, destination } });
  };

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
          <select 
            value={departure} 
            onChange={(e) => setDeparture(e.target.value)}
            style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', background: '#fff' }}
          >
            <option value="">Select Departure (From)</option>
            <option value="Boksburg">Boksburg</option>
            <option value="Johannesburg">Johannesburg</option>
          </select>
          
          <select 
            value={destination} 
            onChange={(e) => setDestination(e.target.value)}
            style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', background: '#fff' }}
          >
            <option value="">Select Destination (To)</option>
            <option value="Johannesburg">Johannesburg</option>
            <option value="Boksburg">Boksburg</option>
          </select>
          
          <button 
            onClick={handleSearch}
            style={{ padding: '12px', backgroundColor: '#FFD15C', color: '#1a1a1a', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}
          >
            Find Route
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaxiSearchPage;