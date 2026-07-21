import React from 'react';

function LoginPage() {
  return (
    <div className="card">
      <h2>Login</h2>
      <input type="text" placeholder="Username" />
      <input type="password" placeholder="Password" />
      <button>Login</button>
      
      <div className="card-footer">
        <a href="/forgot-password">Forgot password?</a>
        <p>Don't have an account? <a href="/register">Sign up</a></p>
      </div>
    </div>
  );
}

export default LoginPage;