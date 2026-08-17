import { Link, NavLink } from 'react-router-dom';
export default function Navbar({ user, darkMode, onToggleDarkMode, onLogout }) {
  return <nav><div className="nav-content"><Link className="brand" to="/"><span className="brand-mark">S</span><span>StockNest<small>PRODUCT MANAGEMENT</small></span></Link><div className="nav-links">{user && <><NavLink to="/">Products</NavLink><span className="username">Hi, {user.username}</span></>}<button className="theme-toggle" onClick={onToggleDarkMode} title="Toggle dark mode">{darkMode ? '☀ Light' : '◐ Dark'}</button>{user && <><NavLink className="nav-add" to="/add">+ Add Product</NavLink><button className="logout" onClick={onLogout}>Logout</button></>}</div></div></nav>;
}
