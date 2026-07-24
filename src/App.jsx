import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import HomePage from './components/home/HomePage';
import TaxiSearchPage from './components/dashboard/TaxiSearchPage';
import RoutePage from './components/routes/RoutePage'; // 👈 Fixed import to match your RoutePage file
import ReviewPage from './components/review/ReviewPage';
import ProfilePage from './components/profile/ProfilePage';
import SupportPage from './components/support/SupportPage';
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';
import AdminManagementPage from './components/admin/AdminManagementPage';
import SafetyTipsPage from './components/safety/SafetyTipsPage';

const ProtectedRoute = ({ children }) => {
  const userRole = localStorage.getItem('userRole');
  if (!userRole) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const AdminRoute = ({ children }) => {
  const userRole = localStorage.getItem('userRole');
  if (userRole !== 'admin') {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Landing page explicitly set to Login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Public Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected App Layout (Accessed only after login) */}
        <Route 
          path="/app" 
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<HomePage />} />
          <Route path="search" element={<TaxiSearchPage />} />
          <Route path="routes" element={<RoutePage />} /> {/* 👈 Points to your RoutePage component */}
          <Route path="reviews" element={<ReviewPage />} />
          <Route path="safety" element={<SafetyTipsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="support" element={<SupportPage />} />
        </Route>

        {/* Protected Admin Dashboard */}
        <Route path="/admin" element={<AdminRoute><AdminManagementPage /></AdminRoute>} />

        {/* Catch-all fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}