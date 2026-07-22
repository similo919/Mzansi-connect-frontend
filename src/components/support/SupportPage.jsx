import React, { useState } from 'react';
import axios from 'axios';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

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
    <div style={{ 
      minHeight: '85vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '40px 20px', 
      background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bgImage}) center/cover no-repeat` 
    }}>
      <div style={{ maxWidth: '500px', width: '100%', backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(8px)', padding: '30px', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#1f2937' }}>Contact & Support</h1>
        
        {submitted ? (
          <div style={{ backgroundColor: '#def7ec', color: '#03543f', padding: '16px', borderRadius: '6px', marginBottom: '16px' }}>
            Thank you! Your issue has been submitted to support.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {error && <div style={{ backgroundColor: '#fde8e8', color: '#9b1c1c', padding: '12px', borderRadius: '6px', marginBottom: '16px' }}>{error}</div>}
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', color: '#374151', fontWeight: '600', marginBottom: '8px' }}>Issue Type</label>
              <select 
                name="issueType" 
                value={formData.issueType} 
                onChange={handleChange}
                style={{ width: '100%', border: '1px solid #d1d5db', padding: '10px', borderRadius: '8px', backgroundColor: '#fff', color: '#374151', outline: 'none' }}
              >
                <option value="Fare Dispute">Fare Dispute</option>
                <option value="Route Error">Incorrect Route Information</option>
                <option value="Technical Bug">App Bug / Technical Issue</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', color: '#374151', fontWeight: '600', marginBottom: '8px' }}>Describe Your Issue</label>
              <textarea 
                name="message" 
                rows="4" 
                value={formData.message} 
                onChange={handleChange}
                placeholder="Provide details about your dispute or problem..."
                style={{ width: '100%', border: '1px solid #d1d5db', padding: '10px', borderRadius: '8px', color: '#374151', outline: 'none' }}
                required
              ></textarea>
            </div>

            <button 
              type="submit" 
              style={{ width: '100%', backgroundColor: '#FFD15C', color: '#1a1a1a', padding: '12px', borderRadius: '8px', fontWeight: '700', border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(255, 209, 92, 0.4)' }}
            >
              Submit Ticket
            </button>
          </form>
        )}
      </div>
    </div>
  );
}