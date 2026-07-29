import React from 'react';
import { ShoppingBag, User, Sparkles, SlidersHorizontal, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const Navbar = ({ currentPath, navigate, togglePresentationHUD, openCompareModal }) => {
  const { count } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="nav-content">
        {/* Brand Logo */}
        <a href="#/" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="brand-logo">
          <div className="brand-icon">
            <Sparkles size={22} />
          </div>
          <div>NEXUS<span>GEAR</span></div>
        </a>

        {/* Navigation Links */}
        <nav className="nav-links">
          <a
            href="#/"
            onClick={(e) => { e.preventDefault(); navigate('/'); }}
            className={`nav-link ${currentPath === '/' ? 'active' : ''}`}
          >
            Home
          </a>
          <a
            href="#/shop"
            onClick={(e) => { e.preventDefault(); navigate('/shop'); }}
            className={`nav-link ${currentPath.startsWith('/shop') ? 'active' : ''}`}
          >
            Shop Gear
          </a>
          <a
            href="#/shop?cat=headphones"
            onClick={(e) => { e.preventDefault(); navigate('/shop?cat=headphones'); }}
            className="nav-link"
          >
            Headsets
          </a>
          <a
            href="#/shop?cat=mouse"
            onClick={(e) => { e.preventDefault(); navigate('/shop?cat=mouse'); }}
            className="nav-link"
          >
            Mouse
          </a>
          <a
            href="#/shop?cat=keyboard"
            onClick={(e) => { e.preventDefault(); navigate('/shop?cat=keyboard'); }}
            className="nav-link"
          >
            Keyboards
          </a>
          <a
            href="#/shop?cat=case"
            onClick={(e) => { e.preventDefault(); navigate('/shop?cat=case'); }}
            className="nav-link"
          >
            PC Cases
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="nav-actions">
          {/* Hardware Compare Button */}
          <button
            onClick={openCompareModal}
            className="btn btn-ghost"
            style={{ padding: '8px 14px', fontSize: '0.9rem' }}
            title="Compare Product Specs"
          >
            <SlidersHorizontal size={16} /> Compare
          </button>

          {/* Academic College Demo Mode Toggle Button */}
          <button
            onClick={togglePresentationHUD}
            className="btn btn-demo"
            style={{ padding: '8px 16px', fontSize: '0.9rem' }}
          >
            🎓 College Demo Mode
          </button>

          {/* Cart Icon Button */}
          <button
            onClick={() => navigate('/cart')}
            className="cart-icon-btn"
            title="View Cart"
          >
            <ShoppingBag size={20} />
            {count > 0 && <span className="cart-badge">{count}</span>}
          </button>

          {/* User Auth Info */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className="user-menu-btn" title={user.email}>
                <User size={16} />
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{user.username}</span>
              </div>
              <button
                onClick={logout}
                className="cart-icon-btn"
                title="Logout"
                style={{ width: '38px', height: '38px' }}
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="btn btn-ghost"
              style={{ padding: '8px 16px', fontSize: '0.9rem' }}
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
