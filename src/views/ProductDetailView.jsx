import React, { useState } from 'react';
import { RotateCw, Sun, Layers, Sparkles, Check, ShoppingBag, ShieldCheck, Sliders, Volume2, Cpu, Eye } from 'lucide-react';
import { getProduct } from '../data/products';
import { ProductCanvas } from '../components/3d/ProductCanvas';
import { useCart } from '../context/CartContext';

export const ProductDetailView = ({ productId, navigate }) => {
  const product = getProduct(productId) || getProduct('hp-nx1');
  const { addToCart } = useCart();

  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedRgb, setSelectedRgb] = useState(product.rgbColors[0]);
  const [engravingText, setEngravingText] = useState(product.defaultEngraving || '');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [lightingEnv, setLightingEnv] = useState('cyber');
  const [autoRotate, setAutoRotate] = useState(true);
  const [explodeMode, setExplodeMode] = useState(false);
  const [quantity, setQuantity] = useState(1);

  // 1. KEYBOARD SPECIALIZED CONTROLS
  const [switchType, setSwitchType] = useState('red');
  const [keyZoneColors, setKeyZoneColors] = useState({
    wasd: '#ff003c',
    arrows: '#00e5ff',
    esc: '#ffb800',
    spacebar: '#39ff14',
    base: null
  });

  // 2. HEADPHONES SPECIALIZED CONTROLS
  const [audioProfile, setAudioProfile] = useState('spatial');
  const [cushionMaterial, setCushionMaterial] = useState('mesh');
  const [headphoneZones, setHeadphoneZones] = useState({
    ringRgb: '#00e5ff',
    micRgb: '#39ff14'
  });

  // 3. MOUSE SPECIALIZED CONTROLS
  const [pollingRate, setPollingRate] = useState('8000Hz');
  const [skateType, setSkateType] = useState('ptfe');
  const [mouseZones, setMouseZones] = useState({
    wheelRgb: '#00e5ff',
    underglowRgb: '#b026ff',
    logoRgb: '#39ff14'
  });

  // 4. PC CASE SPECIALIZED CONTROLS
  const [glassTint, setGlassTint] = useState('smoked');
  const [caseZones, setCaseZones] = useState({
    fanRgb: '#00e5ff',
    gpuRgb: '#ff003c',
    ioRgb: '#b026ff'
  });

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const addonTotal = selectedAddons.reduce((sum, id) => {
    const addon = product.addons.find((a) => a.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  const totalPrice = (product.price + addonTotal) * quantity;

  const handleAddToCart = () => {
    addToCart(product, {
      color: selectedColor,
      rgbColor: selectedRgb,
      engraving: engravingText,
      addonIds: selectedAddons,
      quantity,
      // Category Specific Extra Options
      switchType,
      keyZoneColors,
      audioProfile,
      cushionMaterial,
      headphoneZones,
      pollingRate,
      skateType,
      mouseZones,
      glassTint,
      caseZones
    });
  };

  const isKeyboard = product.category === 'keyboard';
  const isHeadphones = product.category === 'headphones';
  const isMouse = product.category === 'mouse';
  const isCase = product.category === 'case';

  return (
    <div className="page-container">
      <div className="studio-layout">
        {/* LEFT COLUMN: 3D VIEWPORT CANVAS */}
        <div className="viewport-box">
          <ProductCanvas
            category={product.category}
            bodyColor={selectedColor.hex}
            rgbColor={selectedRgb}
            engraving={engravingText}
            lightingEnv={lightingEnv}
            autoRotate={autoRotate}
            explodeMode={explodeMode}
            extraOpts={{
              switchType,
              keyZoneColors,
              cushionMaterial,
              headphoneZones,
              skateType,
              mouseZones,
              glassTint,
              caseZones
            }}
          />

          {/* VIEWPORT CONTROLS BAR */}
          <div className="viewport-controls">
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`v-btn ${autoRotate ? 'active' : ''}`}
              title="Toggle Auto-Rotation"
            >
              <RotateCw size={16} /> {autoRotate ? 'Rotating' : 'Paused'}
            </button>

            <button
              onClick={() => setExplodeMode(!explodeMode)}
              className={`v-btn ${explodeMode ? 'active' : ''}`}
              title="Toggle Exploded Assembly View"
            >
              <Layers size={16} /> {explodeMode ? 'Assembled' : 'Explode View'}
            </button>

            <div style={{ height: '20px', width: '1px', background: 'var(--border-color)', margin: '0 4px' }} />

            <button
              onClick={() => setLightingEnv('cyber')}
              className={`v-btn ${lightingEnv === 'cyber' ? 'active' : ''}`}
              title="Cyber Neon Lighting Environment"
            >
              <Sparkles size={16} /> Neon
            </button>

            <button
              onClick={() => setLightingEnv('studio')}
              className={`v-btn ${lightingEnv === 'studio' ? 'active' : ''}`}
              title="Studio White Lighting Environment"
            >
              <Sun size={16} /> Studio
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: CUSTOMIZATION CONTROL PANEL */}
        <div className="glass-card control-panel">
          <div className="studio-header">
            <div className="hero-tag" style={{ marginBottom: '12px' }}>
              PARAMETRIC 3D CUSTOMIZER STUDIO
            </div>
            <h1>{product.name}</h1>
            <div style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '16px' }}>
              {product.tagline}
            </div>
            <div className="studio-price">${totalPrice}</div>
          </div>

          {/* 1. CHASSIS BODY COLOR SWATCHES */}
          <div className="config-group">
            <div className="config-label">
              <span>Chassis Finish Color</span>
              <span style={{ color: 'var(--accent-cyan)' }}>{selectedColor.name}</span>
            </div>
            <div className="color-options">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c)}
                  className={`color-swatch ${selectedColor.name === c.name ? 'active' : ''}`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* ======================================================== */}
          {/* CATEGORY SPECIFIC CUSTOMIZATION CONTROLS                 */}
          {/* ======================================================== */}

          {/* A. KEYBOARD CATEGORY CONTROLS */}
          {isKeyboard && (
            <>
              {/* Mechanical Switch Type */}
              <div className="config-group" style={{ background: 'rgba(0, 229, 255, 0.04)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div className="config-label">
                  <span>Mechanical Switch Type</span>
                  <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>
                    {switchType.toUpperCase()} SWITCHES
                  </span>
                </div>
                <div className="switch-options-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <button onClick={() => setSwitchType('red')} className={`v-btn ${switchType === 'red' ? 'active' : ''}`} style={{ justifyContent: 'flex-start', padding: '10px' }}>
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff003c', display: 'inline-block' }} />
                    Red (Linear 45g)
                  </button>

                  <button onClick={() => setSwitchType('blue')} className={`v-btn ${switchType === 'blue' ? 'active' : ''}`} style={{ justifyContent: 'flex-start', padding: '10px' }}>
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#0088ff', display: 'inline-block' }} />
                    Blue (Clicky 60g)
                  </button>

                  <button onClick={() => setSwitchType('brown')} className={`v-btn ${switchType === 'brown' ? 'active' : ''}`} style={{ justifyContent: 'flex-start', padding: '10px' }}>
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#a52a2a', display: 'inline-block' }} />
                    Brown (Tactile 55g)
                  </button>

                  <button onClick={() => setSwitchType('optical')} className={`v-btn ${switchType === 'optical' ? 'active' : ''}`} style={{ justifyContent: 'flex-start', padding: '10px' }}>
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#39ff14', display: 'inline-block' }} />
                    Optical (Speed 40g)
                  </button>
                </div>
              </div>

              {/* Per-Zone Particular Key RGB Colors */}
              <div className="config-group" style={{ background: 'rgba(176, 38, 255, 0.04)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--accent-purple)' }}>
                <div className="config-label">
                  <span>Per-Zone Particular Key RGB Colors</span>
                  <span style={{ color: 'var(--accent-purple)', fontSize: '0.8rem' }}>Multi-Zone Lighting</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {/* WASD Color */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>WASD Gaming Cluster:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['#ff003c', '#00e5ff', '#39ff14', '#ffb800', '#b026ff', '#ffffff'].map((hex) => (
                        <button key={hex} onClick={() => setKeyZoneColors((prev) => ({ ...prev, wasd: hex }))} className={`color-swatch ${keyZoneColors.wasd === hex ? 'active' : ''}`} style={{ width: '24px', height: '24px', backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>

                  {/* Arrow Keys Color */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>Arrow Key Cluster:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['#00e5ff', '#39ff14', '#ff003c', '#ffb800', '#b026ff', '#ffffff'].map((hex) => (
                        <button key={hex} onClick={() => setKeyZoneColors((prev) => ({ ...prev, arrows: hex }))} className={`color-swatch ${keyZoneColors.arrows === hex ? 'active' : ''}`} style={{ width: '24px', height: '24px', backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>

                  {/* ESC Accent Key Color */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>ESC Accent Key:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['#ffb800', '#ff003c', '#39ff14', '#00e5ff', '#b026ff', '#ffffff'].map((hex) => (
                        <button key={hex} onClick={() => setKeyZoneColors((prev) => ({ ...prev, esc: hex }))} className={`color-swatch ${keyZoneColors.esc === hex ? 'active' : ''}`} style={{ width: '24px', height: '24px', backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>

                  {/* Spacebar Key Color */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>Spacebar Key:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['#39ff14', '#00e5ff', '#ff003c', '#ffb800', '#b026ff', '#ffffff'].map((hex) => (
                        <button key={hex} onClick={() => setKeyZoneColors((prev) => ({ ...prev, spacebar: hex }))} className={`color-swatch ${keyZoneColors.spacebar === hex ? 'active' : ''}`} style={{ width: '24px', height: '24px', backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* B. HEADPHONES CATEGORY CONTROLS */}
          {isHeadphones && (
            <>
              {/* Audio Sound Profile Selector */}
              <div className="config-group" style={{ background: 'rgba(0, 229, 255, 0.04)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div className="config-label">
                  <span>Audio Sound Profile</span>
                  <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>DSP EQ TUNING</span>
                </div>
                <div className="switch-options-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <button onClick={() => setAudioProfile('spatial')} className={`v-btn ${audioProfile === 'spatial' ? 'active' : ''}`} style={{ justifyContent: 'flex-start', padding: '10px', fontSize: '0.85rem' }}>
                    <Volume2 size={16} /> 360° Spatial Surround
                  </button>

                  <button onClick={() => setAudioProfile('bass')} className={`v-btn ${audioProfile === 'bass' ? 'active' : ''}`} style={{ justifyContent: 'flex-start', padding: '10px', fontSize: '0.85rem' }}>
                    <Volume2 size={16} /> Bass Boosted Immersion
                  </button>

                  <button onClick={() => setAudioProfile('studio')} className={`v-btn ${audioProfile === 'studio' ? 'active' : ''}`} style={{ justifyContent: 'flex-start', padding: '10px', fontSize: '0.85rem' }}>
                    <Volume2 size={16} /> Hi-Res Studio Flat
                  </button>

                  <button onClick={() => setAudioProfile('vocal')} className={`v-btn ${audioProfile === 'vocal' ? 'active' : ''}`} style={{ justifyContent: 'flex-start', padding: '10px', fontSize: '0.85rem' }}>
                    <Volume2 size={16} /> Streamer Vocal Clarity
                  </button>
                </div>
              </div>

              {/* Ear Cushion Material Selector */}
              <div className="config-group">
                <div className="config-label">
                  <span>Ear Cushion Material</span>
                  <span style={{ color: 'var(--accent-purple)', fontWeight: 700 }}>{cushionMaterial.toUpperCase()}</span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => setCushionMaterial('mesh')} className={`v-btn ${cushionMaterial === 'mesh' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center' }}>
                    Cooling Mesh
                  </button>
                  <button onClick={() => setCushionMaterial('leather')} className={`v-btn ${cushionMaterial === 'leather' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center' }}>
                    Protein Leather
                  </button>
                  <button onClick={() => setCushionMaterial('velour')} className={`v-btn ${cushionMaterial === 'velour' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center' }}>
                    Plush Velour
                  </button>
                </div>
              </div>

              {/* Multi-Zone Headphone RGB */}
              <div className="config-group" style={{ background: 'rgba(176, 38, 255, 0.04)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--accent-purple)' }}>
                <div className="config-label">
                  <span>Headset Dual-Zone RGB Lighting</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>Ear Cup Outer Ring:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['#00e5ff', '#39ff14', '#ff003c', '#ffb800', '#b026ff'].map((hex) => (
                        <button key={hex} onClick={() => setHeadphoneZones((prev) => ({ ...prev, ringRgb: hex }))} className={`color-swatch ${headphoneZones.ringRgb === hex ? 'active' : ''}`} style={{ width: '24px', height: '24px', backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>Mic Tip Mute Glow:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['#39ff14', '#ff003c', '#00e5ff', '#ffb800', '#b026ff'].map((hex) => (
                        <button key={hex} onClick={() => setHeadphoneZones((prev) => ({ ...prev, micRgb: hex }))} className={`color-swatch ${headphoneZones.micRgb === hex ? 'active' : ''}`} style={{ width: '24px', height: '24px', backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* C. ESPORTS MOUSE CATEGORY CONTROLS */}
          {isMouse && (
            <>
              {/* Sensor & Polling Rate Selector */}
              <div className="config-group" style={{ background: 'rgba(0, 229, 255, 0.04)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div className="config-label">
                  <span>Esports Polling Rate</span>
                  <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>{pollingRate} HYPERPOLLING</span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {['1000Hz', '4000Hz', '8000Hz'].map((rate) => (
                    <button key={rate} onClick={() => setPollingRate(rate)} className={`v-btn ${pollingRate === rate ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center' }}>
                      <Cpu size={14} /> {rate}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mouse Skates Feet Material */}
              <div className="config-group">
                <div className="config-label">
                  <span>Mouse Skates / Glide Feet</span>
                  <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>{skateType.toUpperCase()}</span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => setSkateType('ptfe')} className={`v-btn ${skateType === 'ptfe' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem' }}>
                    Virgin PTFE
                  </button>
                  <button onClick={() => setSkateType('glass')} className={`v-btn ${skateType === 'glass' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem' }}>
                    Glass Superglides
                  </button>
                  <button onClick={() => setSkateType('ceramic')} className={`v-btn ${skateType === 'ceramic' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem' }}>
                    Ceramic Dots
                  </button>
                </div>
              </div>

              {/* Mouse Tri-Zone RGB Lighting */}
              <div className="config-group" style={{ background: 'rgba(176, 38, 255, 0.04)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--accent-purple)' }}>
                <div className="config-label">
                  <span>Mouse Tri-Zone RGB Illumination</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>Scroll Wheel Glow:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['#00e5ff', '#39ff14', '#ff003c', '#ffb800', '#b026ff'].map((hex) => (
                        <button key={hex} onClick={() => setMouseZones((prev) => ({ ...prev, wheelRgb: hex }))} className={`color-swatch ${mouseZones.wheelRgb === hex ? 'active' : ''}`} style={{ width: '24px', height: '24px', backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>Chassis Underglow:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['#b026ff', '#00e5ff', '#39ff14', '#ff003c', '#ffb800'].map((hex) => (
                        <button key={hex} onClick={() => setMouseZones((prev) => ({ ...prev, underglowRgb: hex }))} className={`color-swatch ${mouseZones.underglowRgb === hex ? 'active' : ''}`} style={{ width: '24px', height: '24px', backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>Rear Emblem Logo:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['#39ff14', '#00e5ff', '#ff003c', '#ffb800', '#b026ff'].map((hex) => (
                        <button key={hex} onClick={() => setMouseZones((prev) => ({ ...prev, logoRgb: hex }))} className={`color-swatch ${mouseZones.logoRgb === hex ? 'active' : ''}`} style={{ width: '24px', height: '24px', backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* D. PC CASE CATEGORY CONTROLS */}
          {isCase && (
            <>
              {/* Glass Side Panel Tint */}
              <div className="config-group" style={{ background: 'rgba(0, 229, 255, 0.04)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div className="config-label">
                  <span>Tempered Glass Panel Tint</span>
                  <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>{glassTint.toUpperCase()}</span>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => setGlassTint('smoked')} className={`v-btn ${glassTint === 'smoked' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem' }}>
                    <Eye size={14} /> Smoked Stealth
                  </button>
                  <button onClick={() => setGlassTint('crystal')} className={`v-btn ${glassTint === 'crystal' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem' }}>
                    <Eye size={14} /> Crystal Clear
                  </button>
                  <button onClick={() => setGlassTint('mirror')} className={`v-btn ${glassTint === 'mirror' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem' }}>
                    <Eye size={14} /> Cyan Mirror
                  </button>
                </div>
              </div>

              {/* PC Case Multi-Zone RGB */}
              <div className="config-group" style={{ background: 'rgba(176, 38, 255, 0.04)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--accent-purple)' }}>
                <div className="config-label">
                  <span>Chassis Multi-Zone RGB Illumination</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>Triple RGB Fans:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['#00e5ff', '#39ff14', '#ff003c', '#ffb800', '#b026ff'].map((hex) => (
                        <button key={hex} onClick={() => setCaseZones((prev) => ({ ...prev, fanRgb: hex }))} className={`color-swatch ${caseZones.fanRgb === hex ? 'active' : ''}`} style={{ width: '24px', height: '24px', backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>Internal GPU Strip:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['#ff003c', '#00e5ff', '#39ff14', '#ffb800', '#b026ff'].map((hex) => (
                        <button key={hex} onClick={() => setCaseZones((prev) => ({ ...prev, gpuRgb: hex }))} className={`color-swatch ${caseZones.gpuRgb === hex ? 'active' : ''}`} style={{ width: '24px', height: '24px', backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>Front I/O Light Bar:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['#b026ff', '#00e5ff', '#39ff14', '#ff003c', '#ffb800'].map((hex) => (
                        <button key={hex} onClick={() => setCaseZones((prev) => ({ ...prev, ioRgb: hex }))} className={`color-swatch ${caseZones.ioRgb === hex ? 'active' : ''}`} style={{ width: '24px', height: '24px', backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* 3. DYNAMIC LASER ENGRAVING INPUT */}
          <div className="config-group">
            <div className="config-label">
              <span>Custom 3D Laser Engraving</span>
              <span style={{ color: 'var(--accent-green)', fontSize: '0.8rem' }}>Live 3D Render</span>
            </div>
            <input
              type="text"
              maxLength={14}
              placeholder="Enter name / gaming tag..."
              value={engravingText}
              onChange={(e) => setEngravingText(e.target.value)}
              className="engraving-input"
            />
            <div style={{ color: 'var(--text-dim)', fontSize: '0.8rem', marginTop: '6px' }}>
              Text maps directly onto the 3D surface in real time.
            </div>
          </div>

          {/* 4. ACCESSORY ADD-ONS */}
          {product.addons && product.addons.length > 0 && (
            <div className="config-group">
              <div className="config-label">Optional Performance Add-ons</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {product.addons.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      style={{
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-md)',
                        background: isChecked ? 'rgba(0, 229, 255, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                        border: isChecked ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer'
                      }}
                    >
                      <div>
                        <div style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 600 }}>{addon.name}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{addon.desc}</div>
                      </div>
                      <div style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>+${addon.price}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* QUANTITY & ADD TO CART */}
          <div style={{ display: 'flex', gap: '16px', marginTop: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255, 255, 255, 0.05)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{ background: 'transparent', border: 'none', color: '#fff', padding: '12px 16px', cursor: 'pointer', fontSize: '1.2rem' }}
              >
                -
              </button>
              <span style={{ color: '#fff', fontWeight: 700, padding: '0 8px' }}>{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                style={{ background: 'transparent', border: 'none', color: '#fff', padding: '12px 16px', cursor: 'pointer', fontSize: '1.2rem' }}
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="btn btn-primary"
              style={{ flex: 1, padding: '16px' }}
            >
              <ShoppingBag size={20} /> Add Custom Build to Cart
            </button>
          </div>
        </div>
      </div>

      {/* HARDWARE SPECS GRID */}
      <div className="glass-card" style={{ marginTop: '60px', padding: '40px' }}>
        <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '24px' }}>
          TECHNICAL <span style={{ color: 'var(--accent-cyan)' }}>SPECIFICATIONS</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {product.specs.map((spec, i) => (
            <div key={i} style={{ background: 'rgba(7, 9, 14, 0.6)', padding: '16px 20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {spec.label}
              </div>
              <div style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 700, marginTop: '4px' }}>
                {spec.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
