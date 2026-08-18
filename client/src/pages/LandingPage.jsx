import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Plus,
  Minus,
  ArrowRight,
  Shield,
  Layers,
  Search,
  Activity,
  SlidersHorizontal,
  Lock,
  Boxes,
  ExternalLink
} from 'lucide-react';

export default function LandingPage({ user, showToast }) {
  const [demoStock, setDemoStock] = useState(18);
  const demoPrice = 799;

  const handleDemoStepper = (delta) => {
    const next = Math.max(0, demoStock + delta);
    setDemoStock(next);
    if (showToast) {
      showToast(`Stock updated: ${next} units (Valuation: ₹${(next * demoPrice).toLocaleString('en-IN')})`, 'success');
    }
  };

  return (
    <div className="landing-page">
      {/* =====================================================================
          1. HERO
          ===================================================================== */}
      <section className="hero-section">
        <div className="hero-version-pill">
          <span className="live-dot" />
          <span>StockNest v2.0 • Full-Stack Inventory Architecture</span>
        </div>

        <h1 className="hero-title">
          Precision inventory control for retail & commerce.
        </h1>

        <p className="hero-subtitle">
          Manage product catalogues, adjust stock counts with one-click optimistic steppers,
          and track real-time valuations through server-side MongoDB aggregation pipelines.
        </p>

        <div className="hero-cta-group">
          {user ? (
            <>
              <Link to="/inventory" className="button primary hero-btn">
                <Package size={16} />
                <span>Go to Inventory Catalog</span>
                <ArrowRight size={15} />
              </Link>
              <Link to="/add" className="button secondary hero-btn">
                <Plus size={16} />
                <span>Add Product</span>
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="button primary hero-btn">
                <span>Launch Inventory Portal</span>
                <ArrowRight size={15} />
              </Link>
              <a href="#capabilities" className="button secondary hero-btn">
                <SlidersHorizontal size={15} />
                <span>Platform Capabilities</span>
              </a>
            </>
          )}
        </div>

        {/* Metric Bar */}
        <div className="hero-metrics-bar">
          <div className="metric-tile">
            <span className="metric-label">CATALOGUE</span>
            <span className="metric-val mono">25 Items</span>
          </div>
          <div className="metric-divider" />
          <div className="metric-tile">
            <span className="metric-label">AGGREGATION</span>
            <span className="metric-val mono">6 Live KPIs</span>
          </div>
          <div className="metric-divider" />
          <div className="metric-tile">
            <span className="metric-label">STEPPER SYNC</span>
            <span className="metric-val mono">&lt; 50ms Optimistic</span>
          </div>
          <div className="metric-divider" />
          <div className="metric-tile">
            <span className="metric-label">SECURITY</span>
            <span className="metric-val mono">JWT / Bcrypt</span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. LIVE WORKSPACE PREVIEW
          ===================================================================== */}
      <section className="preview-section">
        <div className="preview-container">
          <div className="preview-top-bar">
            <div className="preview-breadcrumb">
              <span className="preview-tag">LIVE WORKSPACE PREVIEW</span>
              <span className="preview-sep">/</span>
              <span className="preview-doc">ProductCard.tsx</span>
            </div>
            <div className="preview-status">
              <span className="pulse-green" />
              <span>Connected to MongoDB Cloud</span>
            </div>
          </div>

          <div className="preview-grid">
            {/* Left Schema & Stats */}
            <div className="preview-stats-col">
              <div className="preview-stat-card">
                <span className="p-label">AGGREGATE UNITS</span>
                <strong className="p-value mono">{270 + (demoStock - 18)}</strong>
                <span className="p-sub">Calculated via MongoDB $sum</span>
              </div>
              <div className="preview-stat-card">
                <span className="p-label">PORTFOLIO VALUATION</span>
                <strong className="p-value mono">₹{(185420 + (demoStock - 18) * demoPrice).toLocaleString('en-IN')}</strong>
                <span className="p-sub">$multiply(price, stock)</span>
              </div>
            </div>

            {/* Right Interactive Product Card */}
            <div className="preview-card-col">
              <div className="interactive-product-card">
                <div className="ipc-header">
                  <span className="ipc-category">Electronics</span>
                  <span className={`ipc-badge ${demoStock === 0 ? 'out' : demoStock <= 5 ? 'low' : 'ok'}`}>
                    {demoStock === 0 ? 'Out of Stock' : demoStock <= 5 ? `Low Stock (${demoStock})` : `${demoStock} In Stock`}
                  </span>
                </div>

                <div className="ipc-main">
                  <div className="ipc-info">
                    <h4>Wireless Ergonomic Optical Mouse</h4>
                    <p>Precision dual-mode 2.4GHz + Bluetooth with silent switches.</p>
                  </div>

                  <div className="ipc-calc-row">
                    <div>
                      <span className="ipc-caption">PRICE / PC</span>
                      <div className="ipc-price mono">₹{demoPrice}</div>
                      <span className="ipc-total mono">
                        Valuation: ₹{(demoPrice * demoStock).toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="ipc-stepper-wrap">
                      <span className="ipc-caption">TRY LIVE STEPPER</span>
                      <div className="ipc-stepper">
                        <button
                          type="button"
                          className="ipc-step-btn"
                          onClick={() => handleDemoStepper(-1)}
                          disabled={demoStock === 0}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="ipc-count mono">{demoStock}</span>
                        <button
                          type="button"
                          className="ipc-step-btn"
                          onClick={() => handleDemoStepper(1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. PLATFORM CAPABILITIES
          ===================================================================== */}
      <section id="capabilities" className="capabilities-section">
        <div className="section-head">
          <p className="eyebrow">Architecture & Tooling</p>
          <h2>Engineered for operational clarity</h2>
          <p className="section-sub">
            Built with modern React 18, Express REST APIs, and MongoDB aggregation pipelines.
          </p>
        </div>

        <div className="cap-grid">
          <div className="cap-card">
            <div className="cap-num mono">01</div>
            <h3>Optimistic Stock Stepper</h3>
            <p>
              Adjust product stock counts directly from the card UI with instant client-side updates and automated rollback on failure.
            </p>
          </div>

          <div className="cap-card">
            <div className="cap-num mono">02</div>
            <h3>Dynamic KPI Aggregations</h3>
            <p>
              Calculates catalog size, available units, store valuation, low-stock alerts, and out-of-stock count on the database level.
            </p>
          </div>

          <div className="cap-card">
            <div className="cap-num mono">03</div>
            <h3>Per-Store Data Isolation</h3>
            <p>
              Every merchant receives a private, encrypted catalog partitioned by user ID and verified via JSON Web Tokens.
            </p>
          </div>

          <div className="cap-card">
            <div className="cap-num mono">04</div>
            <h3>Fast Paginated Filtering</h3>
            <p>
              Responsive 9-item grid layout with instant search, category filtering, and sorting by piece price or total stock valuation.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. FOOTER CTA
          ===================================================================== */}
      <section className="landing-cta-section">
        <div className="landing-cta-card">
          <h2>Streamline your store catalogue today.</h2>
          <p>Get started in seconds with our pre-seeded demonstration inventory.</p>
          <div className="cta-buttons">
            {user ? (
              <Link to="/inventory" className="button primary">
                <Package size={16} />
                <span>Go to Inventory</span>
                <ArrowRight size={15} />
              </Link>
            ) : (
              <Link to="/login" className="button primary">
                <span>Sign In to Catalog</span>
                <ArrowRight size={15} />
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
