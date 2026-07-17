import LoginPage from './components/auth/LoginPage.jsx';
import RegisterPage from './components/auth/RegisterPage.jsx';
import RoutePage from './components/routes/RoutePage.jsx';
import ReviewPage from './components/review/ReviewPage.jsx';
import AdminManagementPage from './components/admin/AdminManagementPage.jsx';

function App() {
  return (
    <div className="App">
      <RoutePage />
      <LoginPage />
      <RegisterPage />
      <ReviewPage />
      <AdminManagementPage />
    </div>
  );
}

export default App;