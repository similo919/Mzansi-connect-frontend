import React from 'react';

function RegisterPage() {
  return (
    <div>
      <h2>Register Page</h2>
      <form>
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
export default RegisterPage;