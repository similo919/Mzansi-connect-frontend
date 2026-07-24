import React from 'react';
import { useNavigate } from 'react-router-dom';
import bgImage from '../../assets/image.png';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
      {/* Welcome Hero Section */}
      <div style={{ background: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '15px', color: '#1a1a1a' }}>
          Welcome to Mzansi Connect
        </h1>
        <p style={{ color: '#555', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '30px' }}>
          Your reliable platform for navigating taxi routes, checking fare information, and reading community-driven reviews across South African ranks. Travel smarter, safer, and faster.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
          <button 
            onClick={() => navigate('/app/search')}
            style={{ background: '#ffc107', border: 'none', padding: '12px 24px', fontWeight: 'bold', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem' }}
          >
            Find a Route
          </button>
          <button 
            onClick={() => navigate('/app/reviews')}
            style={{ background: '#1a1a1a', color: '#fff', border: 'none', padding: '12px 24px', fontWeight: 'bold', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem' }}
          >
            Read Reviews
          </button>
        </div>
      </div>

      {/* What You Can Find Here Section */}
      <div style={{ background: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '800', textAlign: 'center', marginBottom: '30px' }}>What You Can Find Here:</h2>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '40px', flexWrap: 'wrap' }}>
          
          {/* Left Column: Essential Information */}
          <div style={{ flex: '1', minWidth: '280px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '15px', color: '#1a1a1a' }}>
              Essential Information for Commuters
            </h3>
            <ul style={{ paddingLeft: '20px', color: '#555', lineHeight: '1.8', marginBottom: '30px' }}>
              <li style={{ marginBottom: '10px' }}>
                <strong>Taxi Rank Locations:</strong> Discover where the nearest taxi ranks are.
              </li>
              <li style={{ marginBottom: '10px' }}>
                <strong>Safety Tips:</strong> Learn how to stay safe while commuting.
              </li>
              <li style={{ marginBottom: '10px' }}>
                <strong>Directions:</strong> Get clear directions to any taxi rank.
              </li>
            </ul>
            <button 
              onClick={() => navigate('/app/search')}
              style={{ background: '#0088cc', color: '#fff', border: 'none', padding: '10px 20px', fontWeight: 'bold', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem' }}
            >
              Get Started
            </button>
          </div>

          {/* Right Column: Help us improve */}
          <div style={{ flex: '1', minWidth: '280px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '15px', color: '#1a1a1a' }}>
              Help us improve by
            </h3>
            <ul style={{ paddingLeft: '20px', color: '#555', lineHeight: '1.8', marginBottom: '30px' }}>
              <li style={{ marginBottom: '10px' }}>
                <strong>Submitting Suggestions:</strong> Share your ideas to enhance our site.
              </li>
              
              <li style={{ marginBottom: '10px' }}>
                <strong>Sharing Experiences:</strong> Tell us about your commuting experiences.
              </li>
              <li style={{ marginBottom: '10px' }}>
                <strong>Recommending Taxi Ranks:</strong> Suggest taxi ranks to be listed.
              </li>
            </ul>
            <button 
              onClick={() => navigate('/app/reviews')}
              style={{ background: '#0088cc', color: '#fff', border: 'none', padding: '10px 20px', fontWeight: 'bold', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem' }}
            >
              Join the discussion
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}