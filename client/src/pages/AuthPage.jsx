import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn, UserPlus, Info } from 'lucide-react';
import api from '../api';

export default function AuthPage({ onLogin }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (username.trim().length < 3) {
      return setError('Username must be at least 3 characters.');
    }

    if (
      isRegistering &&
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password)
    ) {
      return setError(
        'Password must be 8+ characters with uppercase, lowercase, a number, and a special character.'
      );
    }

    if (isRegistering && password !== confirmPassword) {
      return setError('Passwords do not match.');
    }

    setLoading(true);
    try {
      const endpoint = isRegistering ? '/auth/register' : '/auth/login';
      const { data } = await api.post(endpoint, {
        username: username.trim(),
        password
      });

      onLogin(
        data,
        isRegistering
          ? 'Account created successfully. Welcome to StockNest!'
          : `Welcome back, ${data.user.username}!`
      );
      navigate('/');
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Authentication failed. Please check your credentials and try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  function toggleMode() {
    setIsRegistering(!isRegistering);
    setError('');
    setPassword('');
    setConfirmPassword('');
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <img src="/logo.png" alt="StockNest Logo" className="auth-logo-img" />
        <p className="eyebrow">StockNest Inventory</p>
        <h1>{isRegistering ? 'Create Account' : 'Welcome Back'}</h1>
        <p className="auth-copy">
          {isRegistering
            ? 'Sign up to start tracking products, stock levels, and store analytics.'
            : 'Log in to access and manage your product catalogue.'}
        </p>

        {error && <p className="message error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>
            Username
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              placeholder="e.g. store_admin"
              required
            />
          </label>

          <label>
            Password
            <div className="password-field-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isRegistering ? 'new-password' : 'current-password'}
                placeholder={
                  isRegistering ? 'Create a secure password' : 'Enter your password'
                }
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? 'Hide password' : 'Show password'}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>

          {isRegistering && (
            <>
              <div className="password-rules-box">
                <Info size={14} className="rules-icon" />
                <span>Requires 8+ characters with uppercase, lowercase, number & symbol.</span>
              </div>
              <label>
                Confirm Password
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="Repeat your password"
                  required
                />
              </label>
            </>
          )}

          <button className="button primary auth-submit" disabled={loading}>
            {loading ? (
              'Authenticating...'
            ) : isRegistering ? (
              <>
                <UserPlus size={16} />
                Create Account
              </>
            ) : (
              <>
                <LogIn size={16} />
                Sign In
              </>
            )}
          </button>
        </form>

        <p className="switch-auth">
          {isRegistering ? 'Already have an account?' : 'New to StockNest?'}
          <button type="button" onClick={toggleMode}>
            {isRegistering ? 'Sign in' : 'Create an account'}
          </button>
        </p>
      </div>
    </section>
  );
}
