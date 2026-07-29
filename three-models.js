// Three.js parametric 3D models per product category
import * as THREE from 'three';

// Build a mouse model
function buildMouse(bodyColor, rgbColor) {
  const g = new THREE.Group();

  // Body (rounded box via lathe-ish shape using box + spheres blend)
  const bodyGeo = new THREE.BoxGeometry(1.6, 0.55, 2.4, 4, 4, 4);
  // Round the shape by pushing corners
  const pos = bodyGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    if (y > 0) pos.setY(i, y + 0.25 * (1 - Math.abs(x) / 0.8) * (1 - Math.abs(z) / 1.2));
  }
  bodyGeo.computeVertexNormals();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: bodyColor, metalness: 0.4, roughness: 0.35,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  g.add(body);

  // Scroll wheel
  const wheelGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.2, 32);
  const wheelMat = new THREE.MeshStandardMaterial({
    color: rgbColor, emissive: rgbColor, emissiveIntensity: 1.2, metalness: 0.6, roughness: 0.3,
  });
  const wheel = new THREE.Mesh(wheelGeo, wheelMat);
  wheel.rotation.z = Math.PI / 2;
  wheel.position.set(0, 0.55, 0.55);
  g.add(wheel);

  // Left/right button split line
  const lineGeo = new THREE.BoxGeometry(0.02, 0.05, 1.8);
  const lineMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0c });
  const line = new THREE.Mesh(lineGeo, lineMat);
  line.position.set(0, 0.6, 0.2);
  g.add(line);

  // RGB underglow ring
  const ringGeo = new THREE.TorusGeometry(1.0, 0.06, 8, 60);
  const ringMat = new THREE.MeshBasicMaterial({ color: rgbColor });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -0.28;
  ring.scale.z = 1.4;
  g.add(ring);

  // Logo glow
  const logoGeo = new THREE.PlaneGeometry(0.3, 0.3);
  const logoMat = new THREE.MeshBasicMaterial({ color: rgbColor, transparent: true, opacity: 0.9 });
  const logo = new THREE.Mesh(logoGeo, logoMat);
  logo.position.set(0, 0.75, -0.4);
  logo.rotation.x = -0.2;
  g.add(logo);

  g.scale.setScalar(1.4);
  return g;
}

// Keyboard
function buildKeyboard(bodyColor, rgbColor) {
  const g = new THREE.Group();
  const baseGeo = new THREE.BoxGeometry(4.6, 0.25, 1.8);
  const baseMat = new THREE.MeshStandardMaterial({ color: bodyColor, metalness: 0.5, roughness: 0.4 });
  const base = new THREE.Mesh(baseGeo, baseMat);
  g.add(base);

  // Underglow
  const underGeo = new THREE.BoxGeometry(4.7, 0.03, 1.9);
  const underMat = new THREE.MeshBasicMaterial({ color: rgbColor });
  const under = new THREE.Mesh(underGeo, underMat);
  under.position.y = -0.14;
  g.add(under);

  // Key grid
  const rows = 4, cols = 14;
  const keyGeo = new THREE.BoxGeometry(0.26, 0.16, 0.26);
  const keyMat = new THREE.MeshStandardMaterial({ color: 0x141419, metalness: 0.3, roughness: 0.7 });
  const capMat = new THREE.MeshStandardMaterial({
    color: rgbColor, emissive: rgbColor, emissiveIntensity: 0.4,
  });
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key = new THREE.Mesh(keyGeo, r === 0 && (c === 0 || c === cols - 1) ? capMat : keyMat);
      key.position.set(-2.2 + c * 0.32, 0.22, -0.55 + r * 0.32);
      g.add(key);
    }
  }
  // Spacebar
  const spaceGeo = new THREE.BoxGeometry(1.9, 0.16, 0.26);
  const space = new THREE.Mesh(spaceGeo, keyMat);
  space.position.set(0, 0.22, -0.55 + rows * 0.32);
  g.add(space);

  g.rotation.x = -0.05;
  g.scale.setScalar(0.95);
  return g;
}

// Headphones
function buildHeadphones(bodyColor, rgbColor) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, metalness: 0.5, roughness: 0.35 });
  const rgbMat = new THREE.MeshBasicMaterial({ color: rgbColor });

  // Headband
  const bandGeo = new THREE.TorusGeometry(1.3, 0.11, 16, 60, Math.PI);
  const band = new THREE.Mesh(bandGeo, bodyMat);
  band.rotation.z = Math.PI;
  band.position.y = 0.2;
  g.add(band);

  // Ear cups
  for (const sign of [-1, 1]) {
    const cupGeo = new THREE.CylinderGeometry(0.6, 0.55, 0.5, 32);
    const cup = new THREE.Mesh(cupGeo, bodyMat);
    cup.rotation.z = Math.PI / 2;
    cup.position.set(sign * 1.3, -0.5, 0);
    g.add(cup);

    // RGB ring
    const ringGeo = new THREE.TorusGeometry(0.6, 0.05, 12, 40);
    const ring = new THREE.Mesh(ringGeo, rgbMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(sign * 1.56, -0.5, 0);
    g.add(ring);

    // Cup pad
    const padGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.1, 32);
    const padMat = new THREE.MeshStandardMaterial({ color: 0x141419, roughness: 0.9 });
    const pad = new THREE.Mesh(padGeo, padMat);
    pad.rotation.z = Math.PI / 2;
    pad.position.set(sign * 1.6, -0.5, 0);
    g.add(pad);
  }

  // Mic
  const micArmGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8);
  const micArm = new THREE.Mesh(micArmGeo, bodyMat);
  micArm.position.set(-1.5, -0.9, 0.4);
  micArm.rotation.z = -0.5;
  micArm.rotation.x = 0.4;
  g.add(micArm);
  const micTipGeo = new THREE.SphereGeometry(0.08, 12, 12);
  const micTip = new THREE.Mesh(micTipGeo, rgbMat);
  micTip.position.set(-1.85, -1.35, 0.6);
  g.add(micTip);

  g.scale.setScalar(1.0);
  return g;
}

// PC Case
function buildCase(bodyColor, rgbColor) {
  const g = new THREE.Group();

  // Frame
  const frameMat = new THREE.MeshStandardMaterial({ color: bodyColor, metalness: 0.6, roughness: 0.3 });
  const frameGeo = new THREE.BoxGeometry(1.8, 3.4, 2.2);
  const frame = new THREE.Mesh(frameGeo, frameMat);
  g.add(frame);

  // Glass side panel
  const glassGeo = new THREE.PlaneGeometry(1.7, 3.2);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x111119, transparent: true, opacity: 0.35,
    metalness: 0.9, roughness: 0.1, transmission: 0.6, thickness: 0.2,
  });
  const glass = new THREE.Mesh(glassGeo, glassMat);
  glass.position.set(0.91, 0, 0);
  glass.rotation.y = Math.PI / 2;
  g.add(glass);

  // Internal RGB fans
  for (const y of [-0.9, 0.1, 1.1]) {
    const fanGeo = new THREE.TorusGeometry(0.28, 0.05, 8, 40);
    const fanMat = new THREE.MeshBasicMaterial({ color: rgbColor });
    const fan = new THREE.Mesh(fanGeo, fanMat);
    fan.position.set(0.85, y, -0.7);
    fan.rotation.y = Math.PI / 2;
    g.add(fan);
    // fan core
    const coreGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.05, 12);
    const core = new THREE.Mesh(coreGeo, new THREE.MeshStandardMaterial({ color: 0x141419 }));
    core.rotation.z = Math.PI / 2;
    core.position.set(0.87, y, -0.7);
    g.add(core);
  }

  // GPU strip
  const gpuGeo = new THREE.BoxGeometry(1.3, 0.28, 0.6);
  const gpuMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0c, metalness: 0.4 });
  const gpu = new THREE.Mesh(gpuGeo, gpuMat);
  gpu.position.set(0, -0.2, 0.5);
  g.add(gpu);
  const gpuGlowGeo = new THREE.BoxGeometry(1.32, 0.05, 0.62);
  const gpuGlow = new THREE.Mesh(gpuGlowGeo, new THREE.MeshBasicMaterial({ color: rgbColor }));
  gpuGlow.position.set(0, -0.06, 0.5);
  g.add(gpuGlow);

  // Front IO strip
  const ioGeo = new THREE.BoxGeometry(0.05, 3.4, 2.22);
  const io = new THREE.Mesh(ioGeo, frameMat);
  io.position.set(-0.92, 0, 0);
  g.add(io);
  const ioStripGeo = new THREE.BoxGeometry(0.06, 3.3, 0.05);
  const ioStrip = new THREE.Mesh(ioStripGeo, new THREE.MeshBasicMaterial({ color: rgbColor }));
  ioStrip.position.set(-0.95, 0, 1.05);
  g.add(ioStrip);

  g.scale.setScalar(0.85);
  return g;
}

export function buildModel(category, bodyColor, rgbColor) {
  const b = new THREE.Color(bodyColor);
  const r = new THREE.Color(rgbColor);
  switch (category) {
    case 'mouse': return buildMouse(b, r);
    case 'keyboard': return buildKeyboard(b, r);
    case 'headphones': return buildHeadphones(b, r);
    case 'case': return buildCase(b, r);
    default: return buildMouse(b, r);
  }
}

// Full scene manager
export class ProductScene {
  constructor(container, product, opts = {}) {
    this.container = container;
    this.product = product;
    this.bodyColor = opts.bodyColor || product.colors[0].hex;
    this.rgbColor = opts.rgbColor || product.rgbColors[0];

    this.scene = new THREE.Scene();
    this.scene.background = null;

    const rect = container.getBoundingClientRect();
    const w = rect.width || 600;
    const h = rect.height || 600;

    this.camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 100);
    this.camera.position.set(0, 1.4, 6.5);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(w, h);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.3);
    this.scene.add(ambient);
    const key = new THREE.DirectionalLight(0xffffff, 1.0);
    key.position.set(5, 8, 6);
    this.scene.add(key);
    const rim = new THREE.PointLight(0x00e5ff, 2.5, 20);
    rim.position.set(-4, 2, -4);
    this.scene.add(rim);
    const fill = new THREE.PointLight(0xb026ff, 1.2, 20);
    fill.position.set(4, -2, -3);
    this.scene.add(fill);

    // Floor reflection disk
    const floorGeo = new THREE.CircleGeometry(4, 60);
    const floorMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.06 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.6;
    this.scene.add(floor);

    // Model
    this.model = buildModel(product.category, this.bodyColor, this.rgbColor);
    this.scene.add(this.model);

    // Interaction
    this.rotY = 0.6;
    this.rotX = -0.15;
    this.targetRotY = 0.6;
    this.targetRotX = -0.15;
    this.autoRotate = true;

    this._bindEvents();

    this._animate = this._animate.bind(this);
    this._onResize = this._onResize.bind(this);
    window.addEventListener('resize', this._onResize);
    this._animate();
  }

  _bindEvents() {
    const el = this.renderer.domElement;
    let dragging = false;
    let lastX = 0, lastY = 0;

    const onDown = (x, y) => {
      dragging = true; lastX = x; lastY = y; this.autoRotate = false;
      el.style.cursor = 'grabbing';
    };
    const onMove = (x, y) => {
      if (!dragging) return;
      const dx = x - lastX; const dy = y - lastY;
      lastX = x; lastY = y;
      this.targetRotY += dx * 0.01;
      this.targetRotX = Math.max(-1, Math.min(1, this.targetRotX + dy * 0.008));
    };
    const onUp = () => { dragging = false; el.style.cursor = 'grab'; };

    el.style.cursor = 'grab';
    el.addEventListener('mousedown', (e) => onDown(e.clientX, e.clientY));
    window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', onUp);
    el.addEventListener('touchstart', (e) => {
      const t = e.touches[0]; onDown(t.clientX, t.clientY);
    }, { passive: true });
    el.addEventListener('touchmove', (e) => {
      const t = e.touches[0]; onMove(t.clientX, t.clientY);
    }, { passive: true });
    el.addEventListener('touchend', onUp);

    // Wheel zoom
    el.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.camera.position.z = Math.max(3, Math.min(10, this.camera.position.z + e.deltaY * 0.005));
    }, { passive: false });
  }

  setColors({ bodyColor, rgbColor }) {
    if (bodyColor) this.bodyColor = bodyColor;
    if (rgbColor) this.rgbColor = rgbColor;
    // Rebuild model quickly
    this.scene.remove(this.model);
    this.model.traverse((c) => {
      if (c.geometry) c.geometry.dispose();
      if (c.material) {
        if (Array.isArray(c.material)) c.material.forEach((m) => m.dispose());
        else c.material.dispose();
      }
    });
    this.model = buildModel(this.product.category, this.bodyColor, this.rgbColor);
    this.model.rotation.y = this.rotY;
    this.model.rotation.x = this.rotX;
    this.scene.add(this.model);
  }

  _onResize() {
    const rect = this.container.getBoundingClientRect();
    const w = rect.width, h = rect.height;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  _animate() {
    this._raf = requestAnimationFrame(this._animate);
    if (this.autoRotate) this.targetRotY += 0.004;
    this.rotY += (this.targetRotY - this.rotY) * 0.1;
    this.rotX += (this.targetRotX - this.rotX) * 0.1;
    if (this.model) {
      this.model.rotation.y = this.rotY;
      this.model.rotation.x = this.rotX;
    }
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    window.removeEventListener('resize', this._onResize);
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  }
}