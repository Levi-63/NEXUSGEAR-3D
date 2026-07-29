import React, { useState } from 'react';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartView = ({ navigate }) => {
  const { items, removeFromCart, updateQuantity, clearCart, subtotal } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);

  const applyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'COLLEGE100' || code === 'NEXUS20') {
      setDiscountPercent(0.2);
      setPromoApplied(true);
    } else {
      alert('Invalid promo code. Try "COLLEGE100" or "NEXUS20"');
    }
  };

  const discountAmount = subtotal * discountPercent;
  const finalTotal = subtotal - discountAmount;

  if (items.length === 0) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '100px 20px' }}>
        <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', padding: '60px' }}>
          <div style={{ color: 'var(--accent-cyan)', marginBottom: '20px' }}><ShoppingBag size={56} /></div>
          <h2 style={{ fontSize: '2rem', color: '#fff', marginBottom: '12px' }}>YOUR CART IS EMPTY</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
            No custom 3D builds currently in your shopping cart.
          </p>
          <button onClick={() => navigate('/shop')} className="btn btn-primary">
            Explore 3D Customizer Studio →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1 style={{ fontSize: '3rem', color: '#fff', marginBottom: '32px' }}>
        YOUR <span style={{ color: 'var(--accent-cyan)' }}>CUSTOM CART</span> ({items.length})
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.6fr', gap: '40px' }}>
        {/* LEFT COLUMN: CART ITEMS LIST */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {items.map((item) => (
            <div
              key={item.lineId}
              className="glass-card"
              style={{
                padding: '24px',
                display: 'flex',
                gap: '24px',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: '100px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }}
              />

              <div style={{ flex: 1 }}>
                <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 700 }}>{item.name}</div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
                  <span className="hero-tag" style={{ margin: 0, padding: '2px 8px', fontSize: '0.75rem' }}>
                    Finish: {item.color.name}
                  </span>

                  {item.switchType && (
                    <span className="hero-tag" style={{ margin: 0, padding: '2px 8px', fontSize: '0.75rem', borderColor: 'var(--accent-cyan)', color: 'var(--accent-cyan)' }}>
                      Switches: {item.switchType.toUpperCase()}
                    </span>
                  )}

                  {item.cushionMaterial && (
                    <span className="hero-tag" style={{ margin: 0, padding: '2px 8px', fontSize: '0.75rem', borderColor: 'var(--accent-purple)', color: 'var(--accent-purple)' }}>
                      Pads: {item.cushionMaterial.toUpperCase()}
                    </span>
                  )}

                  {item.skateType && (
                    <span className="hero-tag" style={{ margin: 0, padding: '2px 8px', fontSize: '0.75rem', borderColor: 'var(--accent-green)', color: 'var(--accent-green)' }}>
                      Skates: {item.skateType.toUpperCase()}
                    </span>
                  )}

                  {item.glassTint && (
                    <span className="hero-tag" style={{ margin: 0, padding: '2px 8px', fontSize: '0.75rem', borderColor: 'var(--accent-cyan)', color: 'var(--accent-cyan)' }}>
                      Glass: {item.glassTint.toUpperCase()}
                    </span>
                  )}

                  <span className="hero-tag" style={{ margin: 0, padding: '2px 8px', fontSize: '0.75rem', borderColor: item.rgbColor, color: item.rgbColor }}>
                    RGB Spectrum
                  </span>

                  {item.engraving && (
                    <span className="hero-tag" style={{ margin: 0, padding: '2px 8px', fontSize: '0.75rem', borderColor: 'var(--accent-green)', color: 'var(--accent-green)' }}>
                      Engraved: "{item.engraving}"
                    </span>
                  )}
                </div>

                {item.addonNames && item.addonNames.length > 0 && (
                  <div style={{ color: 'var(--text-dim)', fontSize: '0.8rem', marginTop: '4px' }}>
                    Add-ons: {item.addonNames.join(', ')}
                  </div>
                )}
              </div>

              {/* QUANTITY MODIFIER */}
              <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255, 255, 255, 0.05)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <button
                  onClick={() => updateQuantity(item.lineId, -1)}
                  style={{ background: 'transparent', border: 'none', color: '#fff', padding: '8px 12px', cursor: 'pointer' }}
                >
                  -
                </button>
                <span style={{ color: '#fff', fontWeight: 700, padding: '0 6px' }}>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.lineId, 1)}
                  style={{ background: 'transparent', border: 'none', color: '#fff', padding: '8px 12px', cursor: 'pointer' }}
                >
                  +
                </button>
              </div>

              {/* PRICE & REMOVE */}
              <div style={{ textAlign: 'right', minWidth: '100px' }}>
                <div style={{ color: 'var(--accent-cyan)', fontSize: '1.3rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                  ${item.unitPrice * item.quantity}
                </div>
                <button
                  onClick={() => removeFromCart(item.lineId)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--accent-danger)', cursor: 'pointer', marginTop: '6px' }}
                  title="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
            <button onClick={() => navigate('/shop')} className="btn btn-ghost">
              ← Continue Shopping
            </button>
            <button onClick={clearCart} className="btn btn-ghost" style={{ color: 'var(--accent-danger)' }}>
              Clear Cart
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: ORDER SUMMARY */}
        <div className="glass-card" style={{ padding: '32px', height: 'fit-content' }}>
          <h2 style={{ fontSize: '1.6rem', color: '#fff', marginBottom: '24px' }}>
            ORDER <span style={{ color: 'var(--accent-cyan)' }}>SUMMARY</span>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span>Subtotal</span>
              <span style={{ color: '#fff', fontWeight: 600 }}>${subtotal}</span>
            </div>

            {promoApplied && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-green)' }}>
                <span>Academic Discount (20%)</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span>Express Insured Shipping</span>
              <span style={{ color: 'var(--accent-green)', fontWeight: 600 }}>FREE</span>
            </div>

            <div style={{ height: '1px', background: 'var(--border-color)', margin: '8px 0' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff', fontSize: '1.4rem', fontWeight: 700 }}>
              <span>Total</span>
              <span style={{ color: 'var(--accent-cyan)' }}>${finalTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* PROMO FORM */}
          <form onSubmit={applyPromo} style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
            <input
              type="text"
              placeholder="Promo Code (COLLEGE100)"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="engraving-input"
              style={{ fontSize: '0.85rem' }}
            />
            <button type="submit" className="btn btn-ghost" style={{ padding: '8px 14px' }}>
              Apply
            </button>
          </form>

          <button
            onClick={() => navigate('/checkout')}
            className="btn btn-primary"
            style={{ width: '100%', padding: '16px' }}
          >
            Proceed to Checkout <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
