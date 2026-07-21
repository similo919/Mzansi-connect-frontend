function ReviewPage() {
  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Route Reviews</h1>
      
      {/* Summary Box */}
      <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #e9ecef' }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>Overall Rating: 4.8 / 5 ⭐</h3>
        <p style={{ margin: 0, color: '#666' }}>Based on 150+ verified passenger reviews across Gauteng routes.</p>
      </div>

      {/* Existing Reviews List */}
      <div className="review-list" style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <p><strong>@Thabo:</strong> Great service, very fast! ⭐⭐⭐⭐⭐</p>
        <hr style={{ border: '0', borderTop: '1px solid #eee' }} />
        <p><strong>@Sarah:</strong> Taxis are always clean. ⭐⭐⭐⭐</p>
        <hr style={{ border: '0', borderTop: '1px solid #eee' }} />
        <p><strong>@Mandla:</strong> Drivers are professional and safe. ⭐⭐⭐⭐⭐</p>
      </div>

      {/* Leave a Review Section */}
      <div style={{ marginTop: '30px', background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <h4 style={{ marginBottom: '15px' }}>Leave a review</h4>
        <textarea placeholder="Share your experience..." style={{ width: '100%', height: '100px', padding: '10px', display: 'block', marginBottom: '15px', borderRadius: '5px', border: '1px solid #ccc' }}></textarea>
        
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '0.9rem' }}>Select Rating:</label>
        <select style={{ padding: '10px', marginBottom: '15px', display: 'block', width: '100%', borderRadius: '5px', border: '1px solid #ccc' }}>
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Very Good</option>
          <option value="3">3 - Average</option>
          <option value="2">2 - Poor</option>
          <option value="1">1 - Terrible</option>
        </select>
        
        <button style={{ padding: '12px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Submit Review</button>
      </div>
    </div>
  );
}

export default ReviewPage;