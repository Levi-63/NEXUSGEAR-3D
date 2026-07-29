import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Star } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';

export const ShopView = ({ initialCat = 'all', navigate, openCompareModal }) => {
  const [selectedCat, setSelectedCat] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    if (selectedCat !== 'all') {
      result = result.filter((p) => p.category === selectedCat);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-low') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCat, searchQuery, sortBy]);

  return (
    <div className="page-container">
      {/* PAGE HEADER */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '3rem', color: '#fff', marginBottom: '8px' }}>
          GEAR <span style={{ color: 'var(--accent-cyan)' }}>CATALOG</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          Select any item to launch the 360° Parametric 3D Customization Studio
        </p>
      </div>

      {/* CONTROLS BAR */}
      <div className="shop-controls-bar" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        marginBottom: '32px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        padding: '16px 24px',
        borderRadius: 'var(--radius-lg)'
      }}>
        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setSelectedCat('all')}
            className={`v-btn ${selectedCat === 'all' ? 'active' : ''}`}
            style={{ padding: '8px 16px', borderRadius: '20px' }}
          >
            All Products ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCat(cat.key)}
              className={`v-btn ${selectedCat === cat.key ? 'active' : ''}`}
              style={{ padding: '8px 16px', borderRadius: '20px' }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search & Sort Inputs */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', minWidth: '240px' }}>
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search gear..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="engraving-input"
              style={{ paddingLeft: '42px' }}
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="engraving-input"
            style={{ width: 'auto', cursor: 'pointer' }}
          >
            <option value="featured">Featured First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>

          <button onClick={openCompareModal} className="btn btn-ghost" style={{ padding: '8px 14px' }}>
            <SlidersHorizontal size={16} /> Compare Specs
          </button>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      {filteredProducts.length === 0 ? (
        <div className="glass-card shop-empty-state" style={{ padding: '60px', textAlign: 'center' }}>
          <h3 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '12px' }}>NO GEAR MATCHED YOUR SEARCH</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Try searching for a different term or clear filters.</p>
          <button onClick={() => { setSelectedCat('all'); setSearchQuery(''); }} className="btn btn-primary">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((p) => (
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
                    3D Customizer →
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
