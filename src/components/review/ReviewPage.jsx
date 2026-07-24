import React, { useState } from 'react';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

function ReviewPage() {
  const [reviews, setReviews] = useState([
    { name: 'Thabo', text: 'Great service, very fast!', rating: '⭐⭐⭐⭐⭐' },
    { name: 'Sarah', text: 'Taxis are always clean.', rating: '⭐⭐⭐⭐' },
    { name: 'Mandla', text: 'Drivers are professional and safe.', rating: '⭐⭐⭐⭐⭐' }
  ]);
  
  const [newReviewText, setNewReviewText] = useState('');
  const [newRating, setNewRating] = useState('5');

  const handleReviewSubmit = () => {
    if (!newReviewText.trim()) {
      alert('Please write something in your review before submitting!');
      return;
    }

    // Generate stars based on rating selection
    const starMap = { '5': '⭐⭐⭐⭐⭐', '4': '⭐⭐⭐⭐', '3': '⭐⭐⭐', '2': '⭐⭐', '1': '⭐' };
    
    // Create new review object
    const newEntry = {
      name: 'You',
      text: newReviewText,
      rating: starMap[newRating] || '⭐⭐⭐⭐⭐'
    };

    // Add to state list and reset form
    setReviews([newEntry, ...reviews]);
    setNewReviewText('');
    setNewRating('5');
    alert('Thank you! Your review has been submitted successfully.');
  };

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
          <p style={{ margin: 0, color: '#666' }}>Based on {147 + reviews.length} verified passenger reviews across Gauteng routes.</p>
        </div>

        {/* Dynamic Reviews List */}
        <div style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(8px)', padding: '20px', borderRadius: '12px', boxShadow: '0 8px 16px rgba(0,0,0,0.15)', marginBottom: '30px' }}>
          {reviews.map((rev, index) => (
            <React.Fragment key={index}>
              <p><strong>@{rev.name}:</strong> {rev.text} {rev.rating}</p>
              {index < reviews.length - 1 && <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '12px 0' }} />}
            </React.Fragment>
          ))}
        </div>

        {/* Leave a Review Section */}
        <div style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(8px)', padding: '20px', borderRadius: '12px', boxShadow: '0 8px 16px rgba(0,0,0,0.15)' }}>
          <h4 style={{ marginBottom: '15px', color: '#333' }}>Leave a review</h4>
          
          <textarea 
            value={newReviewText}
            onChange={(e) => setNewReviewText(e.target.value)}
            placeholder="Share your experience..." 
            style={{ width: '100%', height: '100px', padding: '10px', display: 'block', marginBottom: '15px', borderRadius: '8px', border: '1px solid #ccc', outline: 'none' }}
          ></textarea>
          
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '0.9rem', color: '#444' }}>Select Rating:</label>
          
          <select 
            value={newRating}
            onChange={(e) => setNewRating(e.target.value)}
            style={{ padding: '10px', marginBottom: '15px', display: 'block', width: '100%', borderRadius: '8px', border: '1px solid #ccc', background: '#fff' }}
          >
            <option value="5">5 - Excellent</option>
            <option value="4">4 - Very Good</option>
            <option value="3">3 - Average</option>
            <option value="2">2 - Poor</option>
            <option value="1">1 - Terrible</option>
          </select>
          
          <button 
            onClick={handleReviewSubmit}
            style={{ padding: '12px 20px', backgroundColor: '#FFD15C', color: '#1a1a1a', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Submit Review
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReviewPage;