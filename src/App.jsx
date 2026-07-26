import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { hasRole, isAuthenticated } from './auth/session';
import MainLayout from './components/layout/MainLayout';
import HomePage from './components/home/HomePage';
import TaxiSearchPage from './components/dashboard/TaxiSearchPage';
import RoutePage from './components/routes/RoutePage';
import ReviewPage from './components/review/ReviewPage';
import ProfilePage from './components/profile/ProfilePage';
import SupportPage from './components/support/SupportPage';
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';
import AdminManagementPage from './components/admin/AdminManagementPage';
import SafetyTipsPage from './components/safety/SafetyTipsPage';

const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const AdminRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (!hasRole('ROLE_ADMIN')) {
    return <ForbiddenPage />;
  }

  return children;
};

function ForbiddenPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      background: '#f3f4f6',
    }}>
      <section style={{
        maxWidth: '520px',
        background: '#fff',
        borderRadius: '12px',
        padding: '28px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
        color: '#111827',
      }}>
        <h1 style={{ margin: '0 0 8px' }}>403</h1>
        <p style={{ margin: 0 }}>You are signed in, but this account is not authorized to access admin tools.</p>
      </section>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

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
          <Route path="routes" element={<RoutePage />} />
          <Route path="reviews" element={<ReviewPage />} />
          <Route path="safety" element={<SafetyTipsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="support" element={<SupportPage />} />
        </Route>

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminManagementPage />
            </AdminRoute>
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
