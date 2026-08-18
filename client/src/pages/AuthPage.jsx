import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
  Shield,
  Check,
  Lock,
  ArrowRight
} from 'lucide-react';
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
      return setError('Username must contain at least 3 characters.');
    }

    if (
      isRegistering &&
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password)
    ) {
      return setError(
        'Password must be 8+ characters with uppercase, lowercase, number and special character.'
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
      navigate('/inventory');
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Authentication failed. Please verify your credentials and try again.'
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
    <section className="auth-wrapper">
      <div className="auth-card-split">
        {/* Left Side: Editorial Brand Panel */}
        <div className="auth-brand-side">
          <div className="auth-brand-head">
            <img src="/logo.png" alt="StockNest Logo" className="auth-logo" />
            <div>
              <span className="auth-title">StockNest</span>
              <span className="auth-sub mono">INVENTORY MANAGEMENT</span>
            </div>
          </div>

          <div className="auth-brand-content">
            <h2>Inventory intelligence for modern commerce.</h2>
            <p className="auth-desc">
              Log in to monitor stock levels, adjust piece quantities with optimistic steppers, and view real-time MongoDB aggregations.
            </p>

            <div className="auth-spec-list">
              <div className="auth-spec-item">
                <span className="spec-bullet">/01</span>
                <div>
                  <strong>Optimistic Stock Stepper</strong>
                  <p>Client-side zero-latency increments with automatic error rollback.</p>
                </div>
              </div>

              <div className="auth-spec-item">
                <span className="spec-bullet">/02</span>
                <div>
                  <strong>Private Catalogs</strong>
                  <p>Encrypted data partitions isolated per authenticated store manager.</p>
                </div>
              </div>

              <div className="auth-spec-item">
                <span className="spec-bullet">/03</span>
                <div>
                  <strong>Live Valuation Engine</strong>
                  <p>Server-side unit price and total stock valuation calculations.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="auth-brand-foot mono">
            <span>● 25 SEEDED ITEMS</span>
            <span>● MONGO CLOUD</span>
          </div>
        </div>

        {/* Right Side: Clean Form */}
        <div className="auth-form-side">
          <div className="form-header">
            <span className="eyebrow">STORE MANAGER ACCESS</span>
            <h1>{isRegistering ? 'Create Account' : 'Sign In'}</h1>
            <p className="form-sub">
              {isRegistering
                ? 'Register to create your isolated inventory catalogue.'
                : 'Enter your credentials to access your products and analytics.'}
            </p>
          </div>

          {error && <div className="message error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <label>
              Username
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                placeholder="store_admin"
                required
              />
            </label>

            <label>
              Password
              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isRegistering ? 'new-password' : 'current-password'}
                  placeholder={
                    isRegistering ? 'Create password' : 'Enter password'
                  }
                  required
                />
                <button
                  type="button"
                  className="pw-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </label>

            {isRegistering && (
              <>
                <div className="pw-rules">
                  <span>8+ chars with uppercase, lowercase, number & symbol</span>
                </div>
                <label>
                  Confirm Password
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                    placeholder="Repeat password"
                    required
                  />
                </label>
              </>
            )}

            <button className="button primary auth-btn" disabled={loading}>
              {loading ? (
                'Verifying credentials...'
              ) : isRegistering ? (
                <>
                  <UserPlus size={15} />
                  <span>Create Account</span>
                </>
              ) : (
                <>
                  <LogIn size={15} />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          <div className="auth-switch-text">
            <span>{isRegistering ? 'Already have an account?' : "Don't have an account?"}</span>
            <button type="button" onClick={toggleMode}>
              {isRegistering ? 'Sign In' : 'Create Account'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
