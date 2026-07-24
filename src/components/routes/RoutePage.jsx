import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function RoutePage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Grab the departure and destination sent from TaxiSearchPage (if available)
  const departure = location.state?.departure || 'Boksburg';
  const destination = location.state?.destination || 'Johannesburg';

  const handleSaveRoute = (routeName, routeDetails, fare, time) => {
    const existingRoutes = JSON.parse(localStorage.getItem('savedRoutes')) || [];
    
    const newRoute = {
      name: `${departure} ➔ ${destination} (${routeName})`,
      details: routeDetails,
      fare,
      time,
      departure,
      destination
    };

    // Check if it's already saved to prevent exact duplicates
    const isAlreadySaved = existingRoutes.some(r => r.name === newRoute.name);
    if (isAlreadySaved) {
      alert('This route is already saved in your profile!');
      return;
    }

    const updatedRoutes = [...existingRoutes, newRoute];
    localStorage.setItem('savedRoutes', JSON.stringify(updatedRoutes));
    alert('Route saved successfully! Check your Profile page.');
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      
      {/* Back button to go back to search */}
      <button 
        onClick={() => navigate(-1)}
        style={{ marginBottom: '20px', padding: '8px 16px', background: '#e0e0e0', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        ← Back to Search
      </button>

      <h1 style={{ fontSize: '32px', marginBottom: '8px', textAlign: 'center', color: '#333' }}>
        Available Taxi Routes
      </h1>
      
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>
        Showing results for: <strong style={{ color: '#1a1a1a' }}>{departure}</strong> ➔ <strong style={{ color: '#1a1a1a' }}>{destination}</strong>
      </p>

      {/* Route Result Card 1 */}
      <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', marginBottom: '20px', borderLeft: '6px solid #FFD15C' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ margin: '0 0 5px 0', color: '#1a1a1a' }}>{departure} ➔ {destination}</h3>
            <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>Main Rank to Bree Street Taxi Rank</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#27ae60' }}>R35.00</span>
            <p style={{ margin: '0', fontSize: '12px', color: '#888' }}>Est. 45 mins</p>
          </div>
        </div>
        <button 
          onClick={() => handleSaveRoute('Main Rank Route', 'Main Rank to Bree Street Taxi Rank', 'R35.00', '45 mins')}
          style={{ marginTop: '15px', padding: '8px 16px', background: '#27ae60', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}
        >
          Save Route
        </button>
      </div>

      {/* Route Result Card 2 (Alternative) */}
      <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', marginBottom: '20px', borderLeft: '6px solid #FFD15C' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ margin: '0 0 5px 0', color: '#1a1a1a' }}>{departure} (Via Highway) ➔ {destination}</h3>
            <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>Express Route via N12 / M2</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#27ae60' }}>R45.00</span>
            <p style={{ margin: '0', fontSize: '12px', color: '#888' }}>Est. 30 mins</p>
          </div>
        </div>
        <button 
          onClick={() => handleSaveRoute('Highway Express', 'Express Route via N12 / M2', 'R45.00', '30 mins')}
          style={{ marginTop: '15px', padding: '8px 16px', background: '#27ae60', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}
        >
          Save Route
        </button>
      </div>

    </div>
  );
}

export default RoutePage;