import React from 'react';

function ReviewPage() {
  return (
    <div>
      <h2>Route Reviews</h2>
      <form>
        <textarea placeholder="Leave a comment..."></textarea>
        <input type="number" min="1" max="5" placeholder="Rating (1-5)" />
        <button type="submit">Submit Review</button>
      </form>
    </div>
  );
}
export default ReviewPage;