import React from 'react';

function RegisterPage() {
  return (
    <div className="card">
      <h2>Create Account</h2>
      <form>
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button type="submit">Register</button>
      </form>
      
      <div className="card-footer">
        <p>Already have an account? <a href="/login">Login here</a></p>
      </div>
    </div>
  );
}
export default RegisterPage;