import { Link, NavLink } from 'react-router-dom';
import { Package, Plus, Sun, Moon, LogOut } from 'lucide-react';

export default function Navbar({ user, darkMode, onToggleDarkMode, onLogout }) {
  const userInitial = user?.username ? user.username.charAt(0).toUpperCase() : 'U';

  return (
    <nav className="site-navbar">
      <div className="nav-content">
        <Link className="brand" to="/" title="StockNest Home">
          <img src="/logo.png" alt="StockNest Logo" className="brand-logo-img" />
          <div>
            <span className="brand-title">StockNest</span>
            <small>INVENTORY SYSTEM</small>
          </div>
        </Link>

        <div className="nav-links">
          {user && (
            <>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                <Package size={15} strokeWidth={2} />
                Products
              </NavLink>
              <NavLink className="nav-add" to="/add">
                <Plus size={15} strokeWidth={2.5} />
                Add Product
              </NavLink>
            </>
          )}

          <button
            className="theme-toggle"
            onClick={onToggleDarkMode}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={15} strokeWidth={2} /> : <Moon size={15} strokeWidth={2} />}
            <span>{darkMode ? 'Light' : 'Dark'}</span>
          </button>

          {user && (
            <div className="user-menu">
              <div className="user-badge" title={`Logged in as ${user.username}`}>
                <span className="avatar">{userInitial}</span>
                <span className="username">{user.username}</span>
              </div>
              <button
                className="logout"
                onClick={onLogout}
                title="Log out of your account"
                aria-label="Log out"
              >
                <LogOut size={15} strokeWidth={2} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
