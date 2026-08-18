import { useEffect, useState } from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import ProductList from './pages/ProductList';
import ProductForm from './pages/ProductForm';
import AuthPage from './pages/AuthPage';
import { setAuthToken } from './api';
import Toast from './components/Toast';

function ProtectedRoute({ loggedIn, children }) {
  return loggedIn ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('stocknest-theme') === 'dark');
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('stocknest-user') || 'null'));
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
    localStorage.setItem('stocknest-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  function showToast(message, type = 'success') {
    setToast({ message, type });
  }

  function handleLogin(data, message) {
    localStorage.setItem('stocknest-token', data.token);
    localStorage.setItem('stocknest-user', JSON.stringify(data.user));
    setAuthToken(data.token);
    setUser(data.user);
    showToast(message);
  }

  function handleLogout() {
    localStorage.removeItem('stocknest-token');
    localStorage.removeItem('stocknest-user');
    setAuthToken('');
    setUser(null);
    showToast('Logged out successfully.', 'info');
  }

  return (
    <>
      <Navbar
        user={user}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onLogout={handleLogout}
      />
      <Toast toast={toast} />
      <main className="app-main-content">
        <Routes>
          <Route path="/" element={<LandingPage user={user} showToast={showToast} />} />
          <Route
            path="/inventory"
            element={
              <ProtectedRoute loggedIn={Boolean(user)}>
                <div className="container">
                  <ProductList showToast={showToast} />
                </div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/add"
            element={
              <ProtectedRoute loggedIn={Boolean(user)}>
                <div className="container">
                  <ProductForm showToast={showToast} />
                </div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit/:id"
            element={
              <ProtectedRoute loggedIn={Boolean(user)}>
                <div className="container">
                  <ProductForm showToast={showToast} />
                </div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/login"
            element={user ? <Navigate to="/inventory" replace /> : <AuthPage onLogin={handleLogin} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
