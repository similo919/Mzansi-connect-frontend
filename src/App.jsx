import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import HomePage from './components/home/HomePage';
import TaxiSearchPage from './components/dashboard/TaxiSearchPage'; // Adjust path if your search component is stored elsewhere
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';
import ReviewPage from './components/review/ReviewPage';
import AdminManagementPage from './components/admin/AdminManagementPage';
import ProfilePage from './components/profile/ProfilePage';
import SupportPage from './components/support/SupportPage';
import SafetyTipsPage from './components/safety/SafetyTipsPage';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<TaxiSearchPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/reviews" element={<ReviewPage />} />
        <Route path="/admin" element={<AdminManagementPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/safety" element={<SafetyTipsPage />} />

      </Routes>
    </div>
  );
}

export default App;