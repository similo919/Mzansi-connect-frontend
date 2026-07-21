import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function ProfilePage() {
  const [user, setUser] = useState({ name: 'Amahle', email: 'amahle@example.com' });
  const [savedRoutes, setSavedRoutes] = useState([]);
  const [reviews, setReviews] = useState([]);

  // Integrating API calls to fetch user-specific data from the backend safely
  useEffect(() => {
    axios.get('/api/users/profile')
      .then(response => {
        if (response.data) {
          if (response.data.user) setUser(response.data.user);
          if (response.data.savedRoutes) setSavedRoutes(response.data.savedRoutes);
          if (response.data.reviews) setReviews(response.data.reviews);
        }
      })
      .catch(error => {
        console.error("Error fetching profile data, keeping fallback state:", error);
      });
  }, []);

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '24px' }} className="p-6 max-w-4xl mx-auto">
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '24px', color: '#1f2937' }} className="text-2xl font-bold mb-4">My Account Profile</h1>
      
      {/* User Information Section */}
      <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', marginBottom: '24px' }} className="bg-white p-4 shadow rounded-lg mb-6">
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px', color: '#374151' }} className="text-xl font-semibold mb-2">User Information</h2>
        <p style={{ marginBottom: '8px', color: '#4b5563' }}><strong>Name:</strong> {user?.name || 'Loading...'}</p>
        <p style={{ color: '#4b5563' }}><strong>Email:</strong> {user?.email || 'Loading...'}</p>
      </div>

      {/* Saved Taxi Routes Section */}
      <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', marginBottom: '24px' }} className="bg-white p-4 shadow rounded-lg mb-6">
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px', color: '#374151' }} className="text-xl font-semibold mb-2">Saved Taxi Routes</h2>
        {savedRoutes.length === 0 ? (
          <p style={{ color: '#6b7280' }} className="text-gray-500">No saved routes yet.</p>
        ) : (
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {savedRoutes.map((route, index) => (
              <li key={index} style={{ borderBottom: '1px solid #e5e7eb', padding: '8px 0', color: '#374151' }} className="border-b py-2">{route.name}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Past User Reviews Section */}
      <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }} className="bg-white p-4 shadow rounded-lg">
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px', color: '#374151' }} className="text-xl font-semibold mb-2">Past Reviews</h2>
        {reviews.length === 0 ? (
          <p style={{ color: '#6b7280' }} className="text-gray-500">You haven't posted any reviews yet.</p>
        ) : (
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {reviews.map((review, index) => (
              <li key={index} style={{ borderBottom: '1px solid #e5e7eb', padding: '8px 0', color: '#374151' }} className="border-b py-2">{review.comment}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}