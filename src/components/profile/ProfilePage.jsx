import React, { useState, useEffect } from 'react';
import axios from 'axios';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

export default function ProfilePage() {
  const [user, setUser] = useState({ name: 'Amahle', email: 'amahle@example.com' });
  const [savedRoutes, setSavedRoutes] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    // Attempt to fetch from backend API
    axios.get('/api/users/profile')
      .then(response => {
        if (response.data) {
          if (response.data.user) setUser(response.data.user);
          if (response.data.savedRoutes && response.data.savedRoutes.length > 0) {
            setSavedRoutes(response.data.savedRoutes);
          } else {
            // Fallback to localStorage if API returns empty saved routes
            const localRoutes = JSON.parse(localStorage.getItem('savedRoutes')) || [];
            setSavedRoutes(localRoutes);
          }
          if (response.data.reviews) setReviews(response.data.reviews);
        }
      })
      .catch(error => {
        console.warn("API profile fetch failed, loading from localStorage fallback:", error);
        // Fallback gracefully to localStorage when backend isn't running or endpoint fails
        const localRoutes = JSON.parse(localStorage.getItem('savedRoutes')) || [];
        setSavedRoutes(localRoutes);
      });
  }, []);

  return (
    <div style={{ 
      minHeight: '85vh', 
      padding: '40px 20px', 
      background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bgImage}) center/cover no-repeat` 
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '24px', color: '#ffffff', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>My Account Profile</h1>
        
        {/* User Information Section */}
        <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(8px)', padding: '20px', borderRadius: '12px', boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px', color: '#374151' }}>User Information</h2>
          <p style={{ marginBottom: '8px', color: '#4b5563' }}><strong>Name:</strong> {user?.name || 'Loading...'}</p>
          <p style={{ color: '#4b5563' }}><strong>Email:</strong> {user?.email || 'Loading...'}</p>
        </div>

        {/* Saved Taxi Routes Section */}
        <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(8px)', padding: '20px', borderRadius: '12px', boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px', color: '#374151' }}>Saved Taxi Routes</h2>
          {savedRoutes.length === 0 ? (
            <p style={{ color: '#6b7280' }}>No saved routes yet.</p>
          ) : (
            <ul style={{ listStyleType: 'none', padding: 0 }}>
              {savedRoutes.map((route, index) => (
                <li key={index} style={{ borderBottom: '1px solid #e5e7eb', padding: '12px 0', color: '#374151', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>{route.name}</strong>
                    <div style={{ fontSize: '13px', color: '#6b7280' }}>{route.details} • Fare: {route.fare} • {route.time}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Past User Reviews Section */}
        <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(8px)', padding: '20px', borderRadius: '12px', boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px', color: '#374151' }}>Past Reviews</h2>
          {reviews.length === 0 ? (
            <p style={{ color: '#6b7280' }}>You haven't posted any reviews yet.</p>
          ) : (
            <ul style={{ listStyleType: 'none', padding: 0 }}>
              {reviews.map((review, index) => (
                <li key={index} style={{ borderBottom: '1px solid #e5e7eb', padding: '8px 0', color: '#374151' }}>{review.comment}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}