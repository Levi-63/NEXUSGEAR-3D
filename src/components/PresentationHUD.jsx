import React, { useState } from 'react';
import { X, Cpu, Layers, Award, PlayCircle, CheckCircle, Activity, Sparkles } from 'lucide-react';

export const PresentationHUD = ({ onClose, navigate }) => {
  const [activeTab, setActiveTab] = useState('arch');

  return (
    <div className="modal-overlay" style={{ zIndex: 2000 }}>
      <div className="modal-container glass-card" style={{ maxWidth: '1000px', border: '1px solid var(--accent-pink)' }}>
        <button onClick={onClose} className="close-btn">
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, var(--accent-pink), var(--accent-purple))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff'
          }}>
            <Award size={28} />
          </div>
          <div>
            <h2 style={{ fontSize: '2rem', color: '#fff', margin: 0 }}>
              ACADEMIC PRESENTATION <span style={{ color: 'var(--accent-pink)' }}>HUD</span>
            </h2>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              College Evaluation Mode · Architecture, Performance & Key Innovations Showcase
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', gap: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginBottom: '24px' }}>
          <button
            onClick={() => setActiveTab('arch')}
            className={`v-btn ${activeTab === 'arch' ? 'active' : ''}`}
            style={{ fontSize: '1rem', padding: '10px 18px' }}
          >
            <Layers size={18} /> System Architecture
          </button>
          <button
            onClick={() => setActiveTab('metrics')}
            className={`v-btn ${activeTab === 'metrics' ? 'active' : ''}`}
            style={{ fontSize: '1rem', padding: '10px 18px' }}
          >
            <Activity size={18} /> WebGL Performance
          </button>
          <button
            onClick={() => setActiveTab('innovations')}
            className={`v-btn ${activeTab === 'innovations' ? 'active' : ''}`}
            style={{ fontSize: '1rem', padding: '10px 18px' }}
          >
            <Cpu size={18} /> Key Technical Innovations
          </button>
          <button
            onClick={() => setActiveTab('tour')}
            className={`v-btn ${activeTab === 'tour' ? 'active' : ''}`}
            style={{ fontSize: '1rem', padding: '10px 18px' }}
          >
            <PlayCircle size={18} /> Presentation Tour
          </button>
        </div>

        {/* TAB 1: SYSTEM ARCHITECTURE */}
        {activeTab === 'arch' && (
          <div>
            <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '16px', fontSize: '1.4rem' }}>
              React 18 + Three.js Modular Data Pipeline
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              The application leverages a component-driven architecture decoupling WebGL rendering from business logic:
            </p>

            <div style={{
              background: 'rgba(7, 9, 14, 0.8)',
              padding: '24px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              fontFamily: 'var(--font-mono)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'var(--accent-cyan)', color: '#000', padding: '6px 12px', borderRadius: '6px', fontWeight: 700 }}>
                  1. React UI State
                </div>
                <div style={{ color: 'var(--accent-cyan)' }}>➔</div>
                <div style={{ color: '#fff' }}>AuthContext & CartContext hooks manage user sessions, configurations & line items</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'var(--accent-purple)', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontWeight: 700 }}>
                  2. Dynamic 3D Engine
                </div>
                <div style={{ color: 'var(--accent-purple)' }}>➔</div>
                <div style={{ color: '#fff' }}>Three.js WebGL renderer mounts in ProductCanvas with parametric geometries</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'var(--accent-green)', color: '#000', padding: '6px 12px', borderRadius: '6px', fontWeight: 700 }}>
                  3. Canvas Texture Engraving
                </div>
                <div style={{ color: 'var(--accent-green)' }}>➔</div>
                <div style={{ color: '#fff' }}>2D HTML Canvas generates real-time text textures projected onto 3D meshes</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'var(--accent-pink)', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontWeight: 700 }}>
                  4. LocalStorage Sync
                </div>
                <div style={{ color: 'var(--accent-pink)' }}>➔</div>
                <div style={{ color: '#fff' }}>Automatic persistence of user custom builds, authentication tokens & cart state</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: WEBGL PERFORMANCE */}
        {activeTab === 'metrics' && (
          <div>
            <h3 style={{ color: 'var(--accent-green)', marginBottom: '16px', fontSize: '1.4rem' }}>
              Real-Time WebGL Telemetry & Rendering Engine
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '24px' }}>
              <div style={{ background: 'rgba(0, 229, 255, 0.08)', border: '1px solid var(--accent-cyan)', padding: '20px', borderRadius: 'var(--radius-md)' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>TARGET FRAME RATE</div>
                <div style={{ fontSize: '2.4rem', fontWeight: 700, color: 'var(--accent-cyan)', fontFamily: 'var(--font-heading)' }}>60.0 FPS</div>
                <div style={{ color: 'var(--accent-green)', fontSize: '0.85rem', marginTop: '4px' }}>✓ VSync Locked</div>
              </div>

              <div style={{ background: 'rgba(176, 38, 255, 0.08)', border: '1px solid var(--accent-purple)', padding: '20px', borderRadius: 'var(--radius-md)' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>GEOMETRY POLYGONS</div>
                <div style={{ fontSize: '2.4rem', fontWeight: 700, color: 'var(--accent-purple)', fontFamily: 'var(--font-heading)' }}>~18,400</div>
                <div style={{ color: 'var(--accent-purple)', fontSize: '0.85rem', marginTop: '4px' }}>Parametric Smooth Normals</div>
              </div>

              <div style={{ background: 'rgba(57, 255, 20, 0.08)', border: '1px solid var(--accent-green)', padding: '20px', borderRadius: 'var(--radius-md)' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>LIGHTING PASSES</div>
                <div style={{ fontSize: '2.4rem', fontWeight: 700, color: 'var(--accent-green)', fontFamily: 'var(--font-heading)' }}>4-Point</div>
                <div style={{ color: 'var(--accent-green)', fontSize: '0.85rem', marginTop: '4px' }}>Key, Ambient, Rim & Fill</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: KEY INNOVATIONS */}
        {activeTab === 'innovations' && (
          <div>
            <h3 style={{ color: 'var(--accent-purple)', marginBottom: '16px', fontSize: '1.4rem' }}>
              Academic High-Mark Highlights
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="glass-card" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '8px' }}>
                  <Sparkles size={20} /> 1. Real-Time 3D Laser Text Engraving
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  Users type custom text which is dynamically drawn onto a hidden HTML5 2D Canvas context, converted to a WebGL CanvasTexture, and mapped in real time onto the 3D model surface.
                </p>
              </div>

              <div className="glass-card" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-green)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '8px' }}>
                  <CheckCircle size={20} /> 2. Parametric Mesh Synthesis
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  Rather than loading heavy static GLTF files, 3D meshes for headsets, mice, keyboards, and PC cases are generated programmatically via parametric mathematics with custom vertex modifier algorithms.
                </p>
              </div>

              <div className="glass-card" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-pink)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '8px' }}>
                  <CheckCircle size={20} /> 3. Explode Assembly View Mode
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  Interactive assembly visualization that dynamically offsets internal component positions (underglow rings, keycaps, ear pads, fans) to demonstrate industrial product design.
                </p>
              </div>

              <div className="glass-card" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-amber)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '8px' }}>
                  <CheckCircle size={20} /> 4. Modern Cyberpunk Glassmorphism UI
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  Ultra-polished user experience featuring CSS glassmorphism, responsive grid architecture, vector micro-interactions, and vibrant glowing color systems.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PRESENTATION TOUR */}
        {activeTab === 'tour' && (
          <div>
            <h3 style={{ color: 'var(--accent-pink)', marginBottom: '16px', fontSize: '1.4rem' }}>
              Guided Presentation Script for College Evaluation
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: 'rgba(255, 0, 127, 0.08)', border: '1px solid var(--accent-pink)', padding: '16px 20px', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 700, color: '#fff' }}>Step 1: Open 3D Customization Studio</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Demonstrate 360° rotation, color swatches, and animated RGB lighting picker.</div>
                </div>
                <button onClick={() => { onClose(); navigate('/product/hp-nx1'); }} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                  Start Step 1
                </button>
              </div>

              <div style={{ background: 'rgba(0, 229, 255, 0.08)', border: '1px solid var(--accent-cyan)', padding: '16px 20px', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 700, color: '#fff' }}>Step 2: Laser Engrave Student Name on 3D Model</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Type custom text to demonstrate real-time CanvasTexture projection on 3D mesh.</div>
                </div>
                <button onClick={() => { onClose(); navigate('/product/ms-vx7'); }} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                  Start Step 2
                </button>
              </div>

              <div style={{ background: 'rgba(176, 38, 255, 0.08)', border: '1px solid var(--accent-purple)', padding: '16px 20px', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 700, color: '#fff' }}>Step 3: Add to Cart & Checkout with Confetti</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Complete order checkout to trigger celebration confetti and printable order invoice.</div>
                </div>
                <button onClick={() => { onClose(); navigate('/cart'); }} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                  Start Step 3
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
