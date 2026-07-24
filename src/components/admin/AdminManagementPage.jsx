import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminManagementPage() {
  const navigate = useNavigate();

  // Security Route Protection
  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role !== 'admin') {
      navigate('/login');
    }
  }, [navigate]);

  // Active tab state: 'routes', 'reviews', or 'users'
  const [activeTab, setActiveTab] = useState('routes');

  // Mock data for initial frontend testing
  const [routes, setRoutes] = useState([
    { id: 1, origin: 'Boksburg', destination: 'Johannesburg', fare: 'R35.00' },
    { id: 2, origin: 'Rank', destination: 'Sandton', fare: 'R45.00' }
  ]);

  const [reviews, setReviews] = useState([
    { id: 1, user: 'Thabo', text: 'Long queues at the rank this morning.', status: 'Pending' }
  ]);

  const [users, setUsers] = useState([
    { id: 1, username: 'Amahle', email: 'amahle@example.com', role: 'ADMIN' },
    { id: 2, username: 'Sipho', email: 'sipho@example.com', role: 'USER' }
  ]);

  // Handlers for UI actions
  const handleDeleteRoute = (id) => {
    setRoutes(routes.filter(r => r.id !== id));
  };

  const handleModerateReview = (id, newStatus) => {
    setReviews(reviews.map(rev => rev.id === id ? { ...rev, status: newStatus } : rev));
  };

  const handleToggleRole = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, role: u.role === 'ADMIN' ? 'USER' : 'ADMIN' } : u));
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Admin Dashboard</h1>
      <p>Manage routes, moderate community submissions, and oversee user accounts.</p>

      {/* Tab Navigation Buttons */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '2px solid #ddd', paddingBottom: '10px' }}>
        <button 
          onClick={() => setActiveTab('routes')}
          style={{ padding: '10px 15px', background: activeTab === 'routes' ? '#1e293b' : '#f1f5f9', color: activeTab === 'routes' ? '#fff' : '#000', border: 'none', cursor: 'pointer', borderRadius: '5px' }}
        >
          Route & Fare Management
        </button>
        <button 
          onClick={() => setActiveTab('reviews')}
          style={{ padding: '10px 15px', background: activeTab === 'reviews' ? '#1e293b' : '#f1f5f9', color: activeTab === 'reviews' ? '#fff' : '#000', border: 'none', cursor: 'pointer', borderRadius: '5px' }}
        >
          Review Moderation
        </button>
        <button 
          onClick={() => setActiveTab('users')}
          style={{ padding: '10px 15px', background: activeTab === 'users' ? '#1e293b' : '#f1f5f9', color: activeTab === 'users' ? '#fff' : '#000', border: 'none', cursor: 'pointer', borderRadius: '5px' }}
        >
          User Management
        </button>
      </div>

      {/* Tab 1: Route & Fare Management */}
      {activeTab === 'routes' && (
        <div>
          <h3>Manage Taxi Routes & Fares</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#f8fafc', textAlign: 'left' }}>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Origin</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Destination</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Fare</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {routes.map(route => (
                <tr key={route.id}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{route.origin}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{route.destination}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{route.fare}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    <button onClick={() => handleDeleteRoute(route.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '3px' }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Review Moderation */}
      {activeTab === 'reviews' && (
        <div>
          <h3>Moderate Community Reviews</h3>
          {reviews.length === 0 ? <p>No pending reviews.</p> : reviews.map(rev => (
            <div key={rev.id} style={{ border: '1px solid #ddd', padding: '15px', margin: '10px 0', borderRadius: '5px', background: '#fff' }}>
              <p><strong>@{rev.user}:</strong> {rev.text}</p>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>Status: <strong>{rev.status}</strong></p>
              <button onClick={() => handleModerateReview(rev.id, 'Approved')} style={{ background: '#22c55e', color: '#fff', border: 'none', padding: '5px 10px', marginRight: '10px', cursor: 'pointer', borderRadius: '3px' }}>Approve</button>
              <button onClick={() => handleModerateReview(rev.id, 'Rejected')} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '3px' }}>Reject</button>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: User Management */}
      {activeTab === 'users' && (
        <div>
          <h3>Manage User Accounts</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#f8fafc', textAlign: 'left' }}>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Username</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Email</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Role</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{u.username}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{u.email}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{u.role}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                    <button onClick={() => handleToggleRole(u.id)} style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '3px' }}>
                      Toggle Role
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminManagementPage;