import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, ShieldCheck, CreditCard, Truck, Printer, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const CheckoutView = ({ navigate }) => {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Order Placed
  const [shippingData, setShippingData] = useState({
    fullName: user ? user.username : 'Alex Mercer',
    email: user ? user.email : 'alex.mercer@college.edu',
    address: '42 Cybernetics Way, Suite 101',
    city: 'San Francisco',
    zip: '94107'
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: '•••• •••• •••• 4242',
    expiry: '12/28',
    cvv: '999'
  });

  const [orderId, setOrderId] = useState('');

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const newOrderId = 'NX-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(newOrderId);
    setStep(3);

    // Fire Confetti Celebration
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });

    clearCart();
  };

  if (step === 3) {
    return (
      <div className="page-container" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <div className="glass-card" style={{ padding: '50px', border: '1px solid var(--accent-green)' }}>
          <div style={{ color: 'var(--accent-green)', marginBottom: '16px' }}>
            <CheckCircle2 size={64} />
          </div>
          <h1 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '8px' }}>
            ORDER CONFIRMED & <span style={{ color: 'var(--accent-green)' }}>ENCRYPTED</span>
          </h1>
          <div style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', fontSize: '1.2rem', marginBottom: '24px' }}>
            ORDER ID: {orderId}
          </div>

          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '32px' }}>
            Thank you, <strong>{shippingData.fullName}</strong>! Your customized 3D gaming gear build is currently being manufactured in our lab and prepared for express shipment.
          </p>

          {/* ORDER TRACKING TIMELINE */}
          <div style={{
            background: 'rgba(7, 9, 14, 0.8)',
            padding: '24px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            marginBottom: '32px',
            textAlign: 'left'
          }}>
            <div style={{ fontWeight: 700, color: '#fff', marginBottom: '16px' }}>REAL-TIME SHIPMENT STATUS</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-green)', fontWeight: 700 }}>
                <CheckCircle2 size={18} /> Order Placed
              </div>
              <div style={{ height: '2px', flex: 1, background: 'var(--accent-green)', margin: '0 12px' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                <Truck size={18} /> 3D Manufacturing
              </div>
              <div style={{ height: '2px', flex: 1, background: 'rgba(255,255,255,0.1)', margin: '0 12px' }} />
              <div style={{ color: 'var(--text-dim)' }}>Dispatched</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button onClick={() => window.print()} className="btn btn-ghost">
              <Printer size={18} /> Print Invoice Receipt
            </button>
            <button onClick={() => navigate('/shop')} className="btn btn-primary">
              Return to Catalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '32px' }}>
        SECURE <span style={{ color: 'var(--accent-cyan)' }}>CHECKOUT</span>
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px' }}>
        {/* CHECKOUT FORM */}
        <div className="glass-card" style={{ padding: '32px' }}>
          {step === 1 && (
            <div>
              <h2 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Truck size={20} color="var(--accent-cyan)" /> 1. Shipping Address
              </h2>
              <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label className="config-label">Full Name</label>
                  <input
                    type="text"
                    required
                    value={shippingData.fullName}
                    onChange={(e) => setShippingData({ ...shippingData, fullName: e.target.value })}
                    className="engraving-input"
                  />
                </div>
                <div>
                  <label className="config-label">Email Address</label>
                  <input
                    type="email"
                    required
                    value={shippingData.email}
                    onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })}
                    className="engraving-input"
                  />
                </div>
                <div>
                  <label className="config-label">Street Address</label>
                  <input
                    type="text"
                    required
                    value={shippingData.address}
                    onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                    className="engraving-input"
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label className="config-label">City</label>
                    <input
                      type="text"
                      required
                      value={shippingData.city}
                      onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                      className="engraving-input"
                    />
                  </div>
                  <div>
                    <label className="config-label">Zip Code</label>
                    <input
                      type="text"
                      required
                      value={shippingData.zip}
                      onChange={(e) => setShippingData({ ...shippingData, zip: e.target.value })}
                      className="engraving-input"
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '16px' }}>
                  Continue to Payment →
                </button>
              </form>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <CreditCard size={20} color="var(--accent-purple)" /> 2. Payment Method
              </h2>
              <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label className="config-label">Card Number</label>
                  <input
                    type="text"
                    required
                    value={paymentData.cardNumber}
                    onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                    className="engraving-input"
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label className="config-label">Expiry</label>
                    <input
                      type="text"
                      required
                      value={paymentData.expiry}
                      onChange={(e) => setPaymentData({ ...paymentData, expiry: e.target.value })}
                      className="engraving-input"
                    />
                  </div>
                  <div>
                    <label className="config-label">CVV</label>
                    <input
                      type="password"
                      required
                      value={paymentData.cvv}
                      onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                      className="engraving-input"
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                  <button type="button" onClick={() => setStep(1)} className="btn btn-ghost">
                    ← Back
                  </button>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                    Complete Order ${subtotal}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* ORDER REVIEW SUMMARY */}
        <div className="glass-card" style={{ padding: '24px', height: 'fit-content' }}>
          <h3 style={{ color: '#fff', marginBottom: '16px', fontSize: '1.2rem' }}>ITEMS IN ORDER</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
            {items.map((item) => (
              <div key={item.lineId} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <div>
                  <div style={{ color: '#fff', fontWeight: 600 }}>{item.name} x{item.quantity}</div>
                  <div style={{ color: 'var(--text-dim)', fontSize: '0.8rem' }}>{item.color.name}</div>
                </div>
                <div style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>${item.unitPrice * item.quantity}</div>
              </div>
            ))}
          </div>

          <div style={{ height: '1px', background: 'var(--border-color)', margin: '16px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
            <span>Total Payable</span>
            <span style={{ color: 'var(--accent-cyan)' }}>${subtotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
