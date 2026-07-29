import React, { useState } from 'react';
import { User, Lock, Mail, Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AuthView = ({ navigate }) => {
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const { login, register } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    try {
      if (isLoginTab) {
        login(email, password);
        navigate('/');
      } else {
        register(email, password, username);
        navigate('/');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed');
    }
  };

  return (
    <div className="page-container" style={{ maxWidth: '500px', margin: '40px auto' }}>
      <div className="glass-card" style={{ padding: '40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#000',
            marginBottom: '16px'
          }}>
            <Sparkles size={28} />
          </div>
          <h1 style={{ fontSize: '2.2rem', color: '#fff' }}>
            NEXUS<span style={{ color: 'var(--accent-cyan)' }}>GEAR</span> AUTH
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Access custom 3D builds, saved configurations & order history
          </p>
        </div>

        {/* TAB TOGGLE */}
        <div style={{ display: 'flex', background: 'rgba(255, 255, 255, 0.04)', padding: '4px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
          <button
            onClick={() => { setIsLoginTab(true); setErrorMsg(''); }}
            className={`v-btn ${isLoginTab ? 'active' : ''}`}
            style={{ flex: 1, justifyContent: 'center', padding: '10px' }}
          >
            Sign In
          </button>
          <button
            onClick={() => { setIsLoginTab(false); setErrorMsg(''); }}
            className={`v-btn ${!isLoginTab ? 'active' : ''}`}
            style={{ flex: 1, justifyContent: 'center', padding: '10px' }}
          >
            Create Account
          </button>
        </div>

        {errorMsg && (
          <div style={{
            background: 'rgba(255, 0, 60, 0.1)',
            border: '1px solid var(--accent-danger)',
            color: '#ff6b8b',
            padding: '12px 16px',
            borderRadius: 'var(--radius-md)',
            marginBottom: '20px',
            fontSize: '0.9rem'
          }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {!isLoginTab && (
            <div>
              <label className="config-label">Gamer Username</label>
              <input
                type="text"
                required
                placeholder="e.g. CyberNinja"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="engraving-input"
              />
            </div>
          )}

          <div>
            <label className="config-label">Email Address</label>
            <input
              type="email"
              required
              placeholder="you@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="engraving-input"
            />
          </div>

          <div>
            <label className="config-label">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="engraving-input"
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ padding: '14px', marginTop: '12px' }}>
            {isLoginTab ? 'Sign In to NexusGear' : 'Register Account'} <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};
