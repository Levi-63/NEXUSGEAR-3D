import React from 'react';

export const Footer = ({ navigate }) => {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '40px 0 20px 0',
      marginTop: '80px'
    }}>
      <div className="page-container" style={{ padding: '0 40px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          paddingBottom: '30px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>
              NEXUS<span style={{ color: 'var(--accent-cyan)' }}>GEAR</span> 3D
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Next-Gen Gaming Gear & Parametric 3D Customization Studio
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span className="hero-tag" style={{ margin: 0 }}>React 18</span>
            <span className="hero-tag" style={{ margin: 0, borderColor: 'var(--accent-purple)', color: 'var(--accent-purple)' }}>Three.js WebGL</span>
            <span className="hero-tag" style={{ margin: 0, borderColor: 'var(--accent-green)', color: 'var(--accent-green)' }}>Vite 5</span>
            <span className="hero-tag" style={{ margin: 0, borderColor: 'var(--accent-pink)', color: 'var(--accent-pink)' }}>College Academic Project</span>
          </div>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '20px',
          color: 'var(--text-dim)',
          fontSize: '0.85rem'
        }}>
          <div>© 2026 NEXUSGEAR 3D · Engineering & Computer Science Department</div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#/" onClick={(e) => { e.preventDefault(); navigate('/'); }} style={{ color: 'inherit', textDecoration: 'none' }}>Home</a>
            <a href="#/shop" onClick={(e) => { e.preventDefault(); navigate('/shop'); }} style={{ color: 'inherit', textDecoration: 'none' }}>Shop</a>
            <a href="#/cart" onClick={(e) => { e.preventDefault(); navigate('/cart'); }} style={{ color: 'inherit', textDecoration: 'none' }}>Cart</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
