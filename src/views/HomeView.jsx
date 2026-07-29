import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, RotateCw, Star } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductCanvas } from '../components/3d/ProductCanvas';

export const HomeView = ({ navigate }) => {
  const heroProduct = PRODUCTS[0];
  const featuredGear = PRODUCTS.filter((p) => p.featured);

  return (
    <div className="page-container">
      {/* HERO SECTION */}
      <section className="hero-grid">
        <div>
          <div className="hero-tag">
            <Sparkles size={14} /> 3D WEBGL STUDIO · REAL-TIME LASER ENGRAVING
          </div>
          <h1 className="hero-title">
            ENGINEERED FOR <br />
            <span>UNFAIR ADVANTAGE.</span>
          </h1>
          <p className="hero-description">
            Customize, configure, and inspect next-generation esports gaming peripherals in real-time parametric 3D WebGL with custom laser-engraved personal signatures.
          </p>
          <div className="hero-actions">
            <button
              onClick={() => navigate(`/product/${heroProduct.id}`)}
              className="btn btn-primary"
            >
              Configure 3D Studio <ArrowRight size={18} />
            </button>
            <button
              onClick={() => navigate('/shop')}
              className="btn btn-ghost"
            >
              Browse Catalog
            </button>
          </div>
        </div>

        <div className="hero-3d-wrapper">
          <ProductCanvas
            category={heroProduct.category}
            bodyColor={heroProduct.colors[0].hex}
            rgbColor={heroProduct.rgbColors[0]}
            engraving={heroProduct.defaultEngraving}
            autoRotate={true}
          />
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            right: '20px',
            background: 'rgba(7, 9, 14, 0.8)',
            backdropFilter: 'blur(16px)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>{heroProduct.name}</div>
              <div style={{ color: 'var(--accent-cyan)', fontSize: '0.85rem' }}>Interactive 360° Drag & Rotate Preview</div>
            </div>
            <button
              onClick={() => navigate(`/product/${heroProduct.id}`)}
              className="btn btn-primary"
              style={{ padding: '6px 14px', fontSize: '0.85rem' }}
            >
              Customize ${heroProduct.price}
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORY GRID */}
      <div className="section-title" style={{ marginTop: '60px' }}>
        <h2>Explore Categories</h2>
        <div className="title-line"></div>
        <button onClick={() => navigate('/shop')} className="btn btn-ghost" style={{ padding: '6px 16px', fontSize: '0.9rem' }}>
          VIEW ALL GEAR →
        </button>
      </div>

      <div className="category-grid">
        {CATEGORIES.map((cat) => {
          const count = PRODUCTS.filter((p) => p.category === cat.key).length;
          return (
            <div
              key={cat.key}
              onClick={() => navigate(`/shop?cat=${cat.key}`)}
              className="glass-card category-card"
              style={{ cursor: 'pointer' }}
            >
              <div className="cat-icon-box">
                <Sparkles size={24} />
              </div>
              <div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>{cat.label}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{count} Models Available</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FEATURED PRODUCTS */}
      <div className="section-title" style={{ marginTop: '40px' }}>
        <h2>Featured Hardware</h2>
        <div className="title-line"></div>
      </div>

      <div className="product-grid">
        {featuredGear.map((p) => (
          <div
            key={p.id}
            onClick={() => navigate(`/product/${p.id}`)}
            className="glass-card product-card"
            style={{ cursor: 'pointer' }}
          >
            <div className="card-img-wrap">
              <img src={p.image} alt={p.name} loading="lazy" />
              <div className="card-badge-rating">
                <Star size={14} fill="var(--accent-amber)" /> {p.rating}
              </div>
            </div>
            <div className="card-body">
              <div className="card-title">{p.name}</div>
              <div className="card-tagline">{p.tagline}</div>
              <div className="card-footer">
                <div className="card-price">${p.price}</div>
                <div className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
                  Configure 3D →
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FEATURES PROMO BANNER */}
      <div className="glass-card feature-banner" style={{
        marginTop: '80px',
        padding: '50px',
        background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.05), rgba(176, 38, 255, 0.08))',
        border: '1px solid var(--border-glow)',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '40px'
      }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ color: 'var(--accent-cyan)' }}><RotateCw size={32} /></div>
          <div>
            <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>360° Real-time 3D Engine</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Parametric WebGL rendering allows full 3D rotation, zooming, and exploded assembly views.</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ color: 'var(--accent-purple)' }}><Zap size={32} /></div>
          <div>
            <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>Laser Engraving Studio</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Custom text mapped directly onto 3D textures in real time for true personalized gear.</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ color: 'var(--accent-green)' }}><ShieldCheck size={32} /></div>
          <div>
            <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>Esports Performance</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Pro-grade sensors, optical switches, per-key RGB illumination, and ultra-lightweight designs.</div>
          </div>
        </div>
      </div>
    </div>
  );
};
