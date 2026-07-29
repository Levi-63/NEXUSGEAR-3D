import React from 'react';
import { X, Check } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export const CompareModal = ({ onClose, navigate }) => {
  return (
    <div className="modal-overlay" style={{ zIndex: 1500 }}>
      <div className="modal-container glass-card" style={{ maxWidth: '1100px' }}>
        <button onClick={onClose} className="close-btn">
          <X size={20} />
        </button>

        <h2 style={{ fontSize: '2rem', color: '#fff', marginBottom: '8px' }}>
          HARDWARE <span style={{ color: 'var(--accent-cyan)' }}>COMPARISON MATRIX</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
          Side-by-side specification breakdown across NexusGear gaming accessories
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                <th style={{ padding: '16px', color: 'var(--text-muted)', fontFamily: 'var(--font-heading)', width: '220px' }}>
                  SPECIFICATION
                </th>
                {PRODUCTS.map((product) => (
                  <th key={product.id} style={{ padding: '16px', minWidth: '200px' }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '8px', marginBottom: '8px' }}
                    />
                    <div style={{ color: '#fff', fontSize: '1rem', fontWeight: 700 }}>{product.name}</div>
                    <div style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-heading)', fontSize: '1.2rem' }}>${product.price}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <td style={{ padding: '16px', color: 'var(--text-muted)', fontWeight: 600 }}>Category</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} style={{ padding: '16px', color: '#fff', textTransform: 'capitalize' }}>
                    {p.category}
                  </td>
                ))}
              </tr>

              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <td style={{ padding: '16px', color: 'var(--text-muted)', fontWeight: 600 }}>Rating</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} style={{ padding: '16px', color: 'var(--accent-amber)', fontWeight: 700 }}>
                    ★ {p.rating} / 5.0 ({p.reviews})
                  </td>
                ))}
              </tr>

              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <td style={{ padding: '16px', color: 'var(--text-muted)', fontWeight: 600 }}>RGB Lighting</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} style={{ padding: '16px', color: 'var(--accent-green)' }}>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {p.rgbColors.map((c, i) => (
                        <span key={i} style={{ width: '12px', height: '12px', borderRadius: '50%', background: c }} />
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <td style={{ padding: '16px', color: 'var(--text-muted)', fontWeight: 600 }}>3D Customizer</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} style={{ padding: '16px', color: 'var(--accent-cyan)' }}>
                    <Check size={18} /> Full WebGL 3D
                  </td>
                ))}
              </tr>

              <tr>
                <td style={{ padding: '16px' }}></td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} style={{ padding: '16px' }}>
                    <button
                      onClick={() => { onClose(); navigate(`/product/${p.id}`); }}
                      className="btn btn-primary"
                      style={{ padding: '8px 14px', fontSize: '0.85rem', width: '100%' }}
                    >
                      Customize 3D →
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
