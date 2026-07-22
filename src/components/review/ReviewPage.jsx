import React from 'react';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

function ReviewPage() {
  return (
    <div style={{ 
      minHeight: '85vh', 
      padding: '40px 20px', 
      background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bgImage}) center/cover no-repeat` 
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: '#ffffff', marginBottom: '24px', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>Route Reviews</h1>
        
        {/* Summary Box */}
        <div style={{ background: 'rgba(248, 249, 250, 0.95)', backdropFilter: 'blur(8px)', padding: '20px', borderRadius: '12px', marginBottom: '30px', border: '1px solid #e9ecef', boxShadow: '0 8px 16px rgba(0,0,0,0.15)' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>Overall Rating: 4.8 / 5 ⭐</h3>
          <p style={{ margin: 0, color: '#666' }}>Based on 150+ verified passenger reviews across Gauteng routes.</p>
        </div>

        {/* Existing Reviews List */}
        <div style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(8px)', padding: '20px', borderRadius: '12px', boxShadow: '0 8px 16px rgba(0,0,0,0.15)', marginBottom: '30px' }}>
          <p><strong>@Thabo:</strong> Great service, very fast! ⭐⭐⭐⭐⭐</p>
          <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '12px 0' }} />
          <p><strong>@Sarah:</strong> Taxis are always clean. ⭐⭐⭐⭐</p>
          <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '12px 0' }} />
          <p><strong>@Mandla:</strong> Drivers are professional and safe. ⭐⭐⭐⭐⭐</p>
        </div>

        {/* Leave a Review Section */}
        <div style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(8px)', padding: '20px', borderRadius: '12px', boxShadow: '0 8px 16px rgba(0,0,0,0.15)' }}>
          <h4 style={{ marginBottom: '15px', color: '#333' }}>Leave a review</h4>
          <textarea placeholder="Share your experience..." style={{ width: '100%', height: '100px', padding: '10px', display: 'block', marginBottom: '15px', borderRadius: '8px', border: '1px solid #ccc', outline: 'none' }}></textarea>
          
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '0.9rem', color: '#444' }}>Select Rating:</label>
          <select style={{ padding: '10px', marginBottom: '15px', display: 'block', width: '100%', borderRadius: '8px', border: '1px solid #ccc', background: '#fff' }}>
            <option value="5">5 - Excellent</option>
            <option value="4">4 - Very Good</option>
            <option value="3">3 - Average</option>
            <option value="2">2 - Poor</option>
            <option value="1">1 - Terrible</option>
          </select>
          
          <button style={{ padding: '12px 20px', backgroundColor: '#FFD15C', color: '#1a1a1a', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Submit Review</button>
        </div>
      </div>
    </div>
  );
}

export default ReviewPage;