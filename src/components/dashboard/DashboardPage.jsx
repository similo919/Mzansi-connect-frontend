import React from 'react';

export default function DashboardPage() {
  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '20px', color: '#1a1a1a' }}>
        Reviews & Community Dashboard
      </h1>
      <p style={{ color: '#555', fontSize: '1rem', lineHeight: '1.5' }}>
        Welcome to the reviews section. Here you can read and share community-driven feedback about South African taxi ranks and routes.
      </p>
    </div>
  );
}