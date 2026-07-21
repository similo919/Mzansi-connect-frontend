import React, { useState } from 'react';
import axios from 'axios';

export default function SupportPage() {
  const [formData, setFormData] = useState({
    issueType: 'Fare Dispute',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // API call to send support ticket to backend
    axios.post('/api/support/ticket', formData)
      .then(response => {
        setSubmitted(true);
        setError('');
      })
      .catch(err => {
        setError('Failed to submit support ticket. Please try again.');
        console.error(err);
      });
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', backgroundColor: '#ffffff', padding: '24px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }} className="p-6 max-w-lg mx-auto bg-white shadow rounded-lg mt-6">
      <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#1f2937' }} className="text-2xl font-bold mb-4">Contact & Support</h1>
      
      {submitted ? (
        <div style={{ backgroundColor: '#def7ec', color: '#03543f', padding: '16px', borderRadius: '6px', marginBottom: '16px' }} className="bg-green-100 text-green-700 p-4 rounded mb-4">
          Thank you! Your issue has been submitted to support.
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          {error && <div style={{ backgroundColor: '#fde8e8', color: '#9b1c1c', padding: '12px', borderRadius: '6px', marginBottom: '16px' }} className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
          
          <div style={{ marginBottom: '16px' }} className="mb-4">
            <label style={{ display: 'block', color: '#374151', fontWeight: '600', marginBottom: '8px' }} className="block text-gray-700 font-semibold mb-2">Issue Type</label>
            <select 
              name="issueType" 
              value={formData.issueType} 
              onChange={handleChange}
              style={{ width: '100%', border: '1px solid #d1d5db', padding: '8px', borderRadius: '4px', backgroundColor: '#fff', color: '#374151' }}
              className="w-full border p-2 rounded"
            >
              <option value="Fare Dispute">Fare Dispute</option>
              <option value="Route Error">Incorrect Route Information</option>
              <option value="Technical Bug">App Bug / Technical Issue</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div style={{ marginBottom: '16px' }} className="mb-4">
            <label style={{ display: 'block', color: '#374151', fontWeight: '600', marginBottom: '8px' }} className="block text-gray-700 font-semibold mb-2">Describe Your Issue</label>
            <textarea 
              name="message" 
              rows="4" 
              value={formData.message} 
              onChange={handleChange}
              placeholder="Provide details about your dispute or problem..."
              style={{ width: '100%', border: '1px solid #d1d5db', padding: '8px', borderRadius: '4px', color: '#374151' }}
              className="w-full border p-2 rounded"
              required
            ></textarea>
          </div>

          <button 
            type="submit" 
            style={{ width: '100%', backgroundColor: '#2563eb', color: 'white', padding: '10px', borderRadius: '4px', fontWeight: '600', border: 'none', cursor: 'pointer' }}
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-semibold"
          >
            Submit Ticket
          </button>
        </form>
      )}
    </div>
  );
}