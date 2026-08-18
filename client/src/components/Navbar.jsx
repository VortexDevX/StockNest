import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Package,
  Plus,
  Sun,
  Moon,
  LogOut,
  LayoutDashboard,
  Zap,
  LogIn,
  Menu,
  X,
  User,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export default function Navbar({ user, darkMode, onToggleDarkMode, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const userInitial = user?.username ? user.username.charAt(0).toUpperCase() : 'U';

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <nav className="site-navbar">
        <div className="nav-content">
          {/* Brand Logo & Name */}
          <Link className="brand" to="/" onClick={closeMenu} title="StockNest Home">
            <img src="/logo.png" alt="StockNest Logo" className="brand-logo-img" />
            <div>
              <span className="brand-title">StockNest</span>
              <small>INVENTORY SYSTEM</small>
            </div>
          </Link>

          {/* Right Action Bar (Sleek, Aligned 32px Header Controls) */}
          <div className="nav-actions-bar">
            {/* Theme Toggle Button */}
            <button
              type="button"
              className="theme-btn"
              onClick={onToggleDarkMode}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={15} color="#fbbf24" strokeWidth={2} /> : <Moon size={15} color="#2563eb" strokeWidth={2} />}
            </button>

            {/* Quick Avatar Chip when logged in */}
            {user && (
              <div className="quick-avatar-chip" title={`Signed in as ${user.username}`}>
                <span>{userInitial}</span>
              </div>
            )}

            {/* Hamburger Button */}
            <button
              type="button"
              className={`hamburger-btn ${isOpen ? 'open' : ''}`}
              onClick={toggleMenu}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={16} strokeWidth={2.2} /> : <Menu size={16} strokeWidth={2.2} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Backdrop Blur Overlay */}
      <div
        className={`mobile-backdrop ${isOpen ? 'active' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Slide-Over Navigation Drawer Sheet */}
      <aside className={`mobile-drawer ${isOpen ? 'open' : ''}`} aria-label="Navigation Drawer">
        <div className="drawer-header">
          {user ? (
            <div className="drawer-user-card">
              <div className="drawer-avatar">{userInitial}</div>
              <div className="drawer-user-info">
                <strong>{user.username}</strong>
                <span className="user-role-badge">
                  <ShieldCheck size={12} />
                  Store Manager
                </span>
              </div>
            </div>
          ) : (
            <div className="drawer-guest-card">
              <div className="drawer-guest-icon">
                <User size={16} />
              </div>
              <div className="drawer-user-info">
                <strong>Welcome Guest</strong>
                <span>Sign in to manage catalog</span>
              </div>
            </div>
          )}
          <button
            type="button"
            className="drawer-close-btn"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <X size={15} />
          </button>
        </div>

        <div className="drawer-nav-list">
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) =>
              `drawer-nav-item ${isActive ? 'active' : ''}`
            }
          >
            <div className="drawer-item-icon">
              <LayoutDashboard size={15} />
            </div>
            <div className="drawer-item-text">
              <span>Overview</span>
              <small>Platform & showcase overview</small>
            </div>
            <ChevronRight size={14} className="chevron" />
          </NavLink>

          {user ? (
            <>
              <NavLink
                to="/inventory"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `drawer-nav-item ${isActive ? 'active' : ''}`
                }
              >
                <div className="drawer-item-icon">
                  <Package size={15} />
                </div>
                <div className="drawer-item-text">
                  <span>Inventory Catalog</span>
                  <small>Live products, KPIs & stock steppers</small>
                </div>
                <ChevronRight size={14} className="chevron" />
              </NavLink>

              <NavLink
                to="/add"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `drawer-nav-item ${isActive ? 'active' : ''}`
                }
              >
                <div className="drawer-item-icon">
                  <Plus size={15} />
                </div>
                <div className="drawer-item-text">
                  <span>Add New Product</span>
                  <small>Create product with live preview</small>
                </div>
                <ChevronRight size={14} className="chevron" />
              </NavLink>
            </>
          ) : (
            <NavLink
              to="/login"
              onClick={closeMenu}
              className={({ isActive }) =>
                `drawer-nav-item ${isActive ? 'active' : ''}`
              }
            >
              <div className="drawer-item-icon">
                <LogIn size={15} />
              </div>
              <div className="drawer-item-text">
                <span>Sign In / Register</span>
                <small>Access your store catalogue</small>
              </div>
              <ChevronRight size={14} className="chevron" />
            </NavLink>
          )}
        </div>

        <div className="drawer-footer">
          <div className="drawer-theme-row">
            <span>Appearance</span>
            <button
              type="button"
              className="drawer-theme-toggle-btn"
              onClick={onToggleDarkMode}
            >
              {darkMode ? (
                <>
                  <Sun size={14} color="#fbbf24" />
                  <span>Light Theme</span>
                </>
              ) : (
                <>
                  <Moon size={14} color="#60a5fa" />
                  <span>Dark Theme</span>
                </>
              )}
            </button>
          </div>

          {user ? (
            <button
              type="button"
              className="drawer-logout-btn"
              onClick={() => {
                closeMenu();
                onLogout();
              }}
            >
              <LogOut size={15} />
              <span>Log Out</span>
            </button>
          ) : (
            <Link
              to="/login"
              onClick={closeMenu}
              className="button primary drawer-cta-btn"
            >
              <Zap size={15} />
              <span>Get Started Free</span>
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}
