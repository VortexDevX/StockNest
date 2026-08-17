import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function AuthPage({ onLogin }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState(''); const [password, setPassword] = useState(''); const [confirmPassword, setConfirmPassword] = useState(''); const [error, setError] = useState(''); const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  async function handleSubmit(event) {
    event.preventDefault(); setError('');
    if (username.trim().length < 3) return setError('Username must be at least 3 characters.');
    if (isRegistering && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password)) return setError('Use 8+ characters with uppercase, lowercase, a number, and a special character.');
    if (isRegistering && password !== confirmPassword) return setError('Passwords do not match.');
    setLoading(true);
    try { const { data } = await api.post(isRegistering ? '/auth/register' : '/auth/login', { username, password }); onLogin(data, isRegistering ? 'Account created successfully. Welcome to StockNest!' : `Welcome back, ${data.user.username}!`); navigate('/'); }
    catch (requestError) { setError(requestError.response?.data?.message || 'Something went wrong. Please try again.'); }
    finally { setLoading(false); }
  }
  return <section className="auth-page"><div className="auth-card"><div className="auth-logo">S</div><p className="eyebrow">WELCOME TO STOCKNEST</p><h1>{isRegistering ? 'Create your account' : 'Welcome back'}</h1><p className="auth-copy">{isRegistering ? 'Choose a username and password to begin managing products.' : 'Log in to access your product inventory.'}</p>{error && <p className="message error">{error}</p>}<form onSubmit={handleSubmit}><label>Username<input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" placeholder="Enter your username" /></label><label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={isRegistering ? 'new-password' : 'current-password'} placeholder={isRegistering ? 'Create a strong password' : 'Enter your password'} /></label>{isRegistering && <><p className="password-rules">At least 8 characters, with uppercase, lowercase, a number, and a special character.</p><label>Confirm Password<input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} autoComplete="new-password" placeholder="Enter the same password again" /></label></>}<button className="button primary auth-submit" disabled={loading}>{loading ? 'Please wait...' : isRegistering ? 'Create Account' : 'Log In'}</button></form><p className="switch-auth">{isRegistering ? 'Already have an account?' : 'New to StockNest?'} <button onClick={() => { setIsRegistering(!isRegistering); setError(''); setConfirmPassword(''); }}>{isRegistering ? 'Log in' : 'Create an account'}</button></p></div></section>;
}
