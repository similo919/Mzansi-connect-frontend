import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import NavBar from './NavBar';

export default function MainLayout() {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole');

  useEffect(() => {
    if (!userRole) {
      navigate('/login', { replace: true });
    }
  }, [userRole, navigate]);

  if (!userRole) {
    return null;
  }

  return (
    <div>
      <NavBar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}