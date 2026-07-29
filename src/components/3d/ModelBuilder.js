import * as THREE from 'three';

/**
 * Creates a dynamic CanvasTexture with custom text laser-engraved
 */
function createEngravingTexture(text = '') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#0a0a0c';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (text.trim()) {
    // Cyber laser text border & text
    ctx.strokeStyle = '#00e5ff';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

    ctx.font = 'bold 36px "Rajdhani", sans-serif';
    ctx.fillStyle = '#00e5ff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Laser glow
    ctx.shadowColor = '#00e5ff';
    ctx.shadowBlur = 12;
    ctx.fillText(text.toUpperCase(), canvas.width / 2, canvas.height / 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// ----------------------------------------------------
// BUILD MOUSE MODEL (WITH SKATE MATERIAL & MULTI-ZONE RGB)
// ----------------------------------------------------
function buildMouse(bodyColor, defaultRgbColor, engraving = '', explode = false, mouseOpts = {}) {
  const g = new THREE.Group();

  const {
    skateType = 'ptfe', // 'ptfe' | 'glass' | 'ceramic'
    mouseZones = {}
  } = mouseOpts;

  const wheelColor = new THREE.Color(mouseZones.wheelRgb || defaultRgbColor);
  const underglowColor = new THREE.Color(mouseZones.underglowRgb || defaultRgbColor);
  const logoColor = new THREE.Color(mouseZones.logoRgb || defaultRgbColor);

  // Base Body
  const bodyGeo = new THREE.BoxGeometry(1.6, 0.55, 2.4, 4, 4, 4);
  const pos = bodyGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    if (y > 0) pos.setY(i, y + 0.25 * (1 - Math.abs(x) / 0.8) * (1 - Math.abs(z) / 1.2));
  }
  bodyGeo.computeVertexNormals();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: bodyColor,
    metalness: 0.45,
    roughness: 0.3,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  if (explode) body.position.y += 0.25;
  g.add(body);

  // Scroll Wheel
  const wheelGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.2, 32);
  const wheelMat = new THREE.MeshStandardMaterial({
    color: wheelColor,
    emissive: wheelColor,
    emissiveIntensity: 1.4,
    metalness: 0.7,
    roughness: 0.2,
  });
  const wheel = new THREE.Mesh(wheelGeo, wheelMat);
  wheel.rotation.z = Math.PI / 2;
  wheel.position.set(0, 0.55 + (explode ? 0.6 : 0), 0.55);
  g.add(wheel);

  // Split Line
  const lineGeo = new THREE.BoxGeometry(0.02, 0.05, 1.8);
  const lineMat = new THREE.MeshStandardMaterial({ color: 0x050508 });
  const line = new THREE.Mesh(lineGeo, lineMat);
  line.position.set(0, 0.6, 0.2);
  g.add(line);

  // Underglow Ring
  const ringGeo = new THREE.TorusGeometry(1.0, 0.06, 12, 60);
  const ringMat = new THREE.MeshBasicMaterial({ color: underglowColor });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -0.28 - (explode ? 0.4 : 0);
  ring.scale.z = 1.4;
  g.add(ring);

  // Rear Emblem / Logo Glow
  const logoGeo = new THREE.PlaneGeometry(0.35, 0.35);
  const logoMat = new THREE.MeshBasicMaterial({ color: logoColor, transparent: true, opacity: 0.95 });
  const logo = new THREE.Mesh(logoGeo, logoMat);
  logo.position.set(0, 0.7 + (explode ? 0.25 : 0), -0.4);
  logo.rotation.x = -0.25;
  g.add(logo);

  // 3D Mouse Glide Skates (PTFE / Glass Superglides / Ceramic)
  const skateMatMap = {
    ptfe: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.1 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x00e5ff, transmission: 0.9, opacity: 0.8, roughness: 0.05 }),
    ceramic: new THREE.MeshStandardMaterial({ color: 0xffb800, roughness: 0.1, metalness: 0.9 })
  };
  const skateMat = skateMatMap[skateType] || skateMatMap.ptfe;
  const skateGroup = new THREE.Group();

  for (const zPos of [0.8, -0.8]) {
    const skateGeo = new THREE.BoxGeometry(1.2, 0.03, 0.3);
    const skate = new THREE.Mesh(skateGeo, skateMat);
    skate.position.set(0, -0.32 - (explode ? 0.6 : 0), zPos);
    skateGroup.add(skate);
  }
  g.add(skateGroup);

  // Laser Engraving Badge
  if (engraving) {
    const textTex = createEngravingTexture(engraving);
    const badgeGeo = new THREE.PlaneGeometry(0.8, 0.22);
    const badgeMat = new THREE.MeshBasicMaterial({ map: textTex, transparent: true });
    const badge = new THREE.Mesh(badgeGeo, badgeMat);
    badge.position.set(0, 0.65 + (explode ? 0.2 : 0), -0.7);
    badge.rotation.x = -0.3;
    g.add(badge);
  }

  g.scale.setScalar(1.35);
  return g;
}

// ----------------------------------------------------
// BUILD KEYBOARD MODEL WITH SWITCHES & INDIVIDUAL KEY COLORS
// ----------------------------------------------------
function buildKeyboard(bodyColor, defaultRgbColor, engraving = '', explode = false, keyboardOpts = {}) {
  const g = new THREE.Group();

  const {
    switchType = 'red',
    keyZoneColors = {
      wasd: '#ff003c',
      arrows: '#00e5ff',
      esc: '#ffb800',
      spacebar: '#39ff14',
      base: null
    }
  } = keyboardOpts;

  const rgbColor = new THREE.Color(defaultRgbColor);

  const switchStemColors = {
    red: 0xff003c,
    blue: 0x0088ff,
    brown: 0x8b4513,
    optical: 0x39ff14
  };

  const stemColor = switchStemColors[switchType] || switchStemColors.red;
  const stemMat = new THREE.MeshStandardMaterial({ color: stemColor, roughness: 0.3, metalness: 0.2 });
  const housingMat = new THREE.MeshStandardMaterial({ color: 0x222530, roughness: 0.5 });

  // Aluminum Frame Base
  const baseGeo = new THREE.BoxGeometry(4.6, 0.25, 1.8);
  const baseMat = new THREE.MeshStandardMaterial({ color: bodyColor, metalness: 0.6, roughness: 0.3 });
  const base = new THREE.Mesh(baseGeo, baseMat);
  g.add(base);

  // RGB Underglow Strip
  const underGeo = new THREE.BoxGeometry(4.7, 0.04, 1.9);
  const underMat = new THREE.MeshBasicMaterial({ color: rgbColor });
  const under = new THREE.Mesh(underGeo, underMat);
  under.position.y = -0.14 - (explode ? 0.4 : 0);
  g.add(under);

  // Mechanical Switches Group
  const switchesGroup = new THREE.Group();
  const switchGeo = new THREE.BoxGeometry(0.18, 0.1, 0.18);
  const stemGeo = new THREE.BoxGeometry(0.06, 0.08, 0.06);

  // Key Matrix
  const rows = 4, cols = 14;
  const keyGeo = new THREE.BoxGeometry(0.26, 0.16, 0.26);

  const defaultKeyMat = new THREE.MeshStandardMaterial({ color: 0x12141a, metalness: 0.3, roughness: 0.6 });

  const keyGroup = new THREE.Group();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const posX = -2.1 + c * 0.31;
      const posZ = -0.55 + r * 0.31;

      // 1. Render Switch Housing & Stem
      const swHousing = new THREE.Mesh(switchGeo, housingMat);
      swHousing.position.set(posX, 0.18, posZ);
      switchesGroup.add(swHousing);

      const swStem = new THREE.Mesh(stemGeo, stemMat);
      swStem.position.set(posX, 0.24, posZ);
      switchesGroup.add(swStem);

      // 2. Determine Zone RGB Color for this Key
      let keyColorHex = null;

      // ESC key
      if (r === 0 && c === 0) {
        keyColorHex = keyZoneColors.esc || defaultRgbColor;
      }
      // WASD keys (W: r=1, c=2; A: r=2, c=1; S: r=2, c=2; D: r=2, c=3)
      else if ((r === 1 && c === 2) || (r === 2 && (c === 1 || c === 2 || c === 3))) {
        keyColorHex = keyZoneColors.wasd || defaultRgbColor;
      }
      // Arrow keys (Up: r=2, c=12; Left: r=3, c=11; Down: r=3, c=12; Right: r=3, c=13)
      else if ((r === 2 && c === 12) || (r === 3 && (c === 11 || c === 12 || c === 13))) {
        keyColorHex = keyZoneColors.arrows || defaultRgbColor;
      }
      // Spacebar (r=3, c=6)
      else if (r === 3 && c === 6) {
        keyColorHex = keyZoneColors.spacebar || defaultRgbColor;
      }
      // General Base Key Color option
      else if (keyZoneColors.base) {
        keyColorHex = keyZoneColors.base;
      }

      let activeMat = defaultKeyMat;
      if (keyColorHex) {
        activeMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(keyColorHex),
          emissive: new THREE.Color(keyColorHex),
          emissiveIntensity: 0.65,
          roughness: 0.3,
          metalness: 0.2
        });
      }

      const key = new THREE.Mesh(keyGeo, activeMat);
      key.position.set(posX, 0.26 + (explode ? 0.35 : 0), posZ);
      keyGroup.add(key);
    }
  }

  g.add(switchesGroup);
  g.add(keyGroup);

  // Laser Engraved Custom Plate Tag
  if (engraving) {
    const textTex = createEngravingTexture(engraving);
    const plateGeo = new THREE.PlaneGeometry(1.4, 0.26);
    const plateMat = new THREE.MeshBasicMaterial({ map: textTex, transparent: true });
    const plate = new THREE.Mesh(plateGeo, plateMat);
    plate.position.set(0, 0.16, 0.92);
    plate.rotation.x = -Math.PI / 2;
    g.add(plate);
  }

  g.rotation.x = -0.08;
  g.scale.setScalar(0.95);
  return g;
}

// ----------------------------------------------------
// BUILD HEADPHONES MODEL (WITH CUSHION MATERIAL & DUAL-ZONE RGB)
// ----------------------------------------------------
function buildHeadphones(bodyColor, defaultRgbColor, engraving = '', explode = false, hpOpts = {}) {
  const g = new THREE.Group();

  const {
    cushionMaterial = 'mesh', // 'mesh' | 'leather' | 'velour'
    headphoneZones = {}
  } = hpOpts;

  const ringColor = new THREE.Color(headphoneZones.ringRgb || defaultRgbColor);
  const micColor = new THREE.Color(headphoneZones.micRgb || defaultRgbColor);

  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, metalness: 0.55, roughness: 0.3 });
  const ringMat = new THREE.MeshBasicMaterial({ color: ringColor });
  const micMat = new THREE.MeshBasicMaterial({ color: micColor });

  // Cushion Material Textures
  const cushionMats = {
    mesh: new THREE.MeshStandardMaterial({ color: 0x1a2230, roughness: 0.8, metalness: 0.1 }),
    leather: new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.2, metalness: 0.4 }),
    velour: new THREE.MeshStandardMaterial({ color: 0x2d323e, roughness: 0.95, metalness: 0.0 })
  };
  const padMat = cushionMats[cushionMaterial] || cushionMats.mesh;

  // Headband
  const bandGeo = new THREE.TorusGeometry(1.3, 0.11, 16, 60, Math.PI);
  const band = new THREE.Mesh(bandGeo, bodyMat);
  band.rotation.z = Math.PI;
  band.position.y = 0.25 + (explode ? 0.5 : 0);
  g.add(band);

  // Ear Cups
  for (const sign of [-1, 1]) {
    const cupGroup = new THREE.Group();
    const cupGeo = new THREE.CylinderGeometry(0.6, 0.55, 0.5, 32);
    const cup = new THREE.Mesh(cupGeo, bodyMat);
    cup.rotation.z = Math.PI / 2;
    cupGroup.add(cup);

    // Cup Ring RGB
    const ringGeo = new THREE.TorusGeometry(0.6, 0.05, 12, 40);
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = sign * 0.26;
    cupGroup.add(ring);

    // Cushion Pad
    const padGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.12, 32);
    const pad = new THREE.Mesh(padGeo, padMat);
    pad.rotation.z = Math.PI / 2;
    pad.position.x = sign * (0.32 + (explode ? 0.2 : 0));
    cupGroup.add(pad);

    cupGroup.position.set(sign * (1.3 + (explode ? 0.3 : 0)), -0.5, 0);
    g.add(cupGroup);
  }

  // Retractable Microphone Arm
  const micArmGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.1, 8);
  const micArm = new THREE.Mesh(micArmGeo, bodyMat);
  micArm.position.set(-1.4, -0.9, 0.4);
  micArm.rotation.z = -0.5;
  micArm.rotation.x = 0.4;
  g.add(micArm);

  const micTipGeo = new THREE.SphereGeometry(0.09, 16, 16);
  const micTip = new THREE.Mesh(micTipGeo, micMat);
  micTip.position.set(-1.8, -1.35, 0.65);
  g.add(micTip);

  // Laser Engraved Badge on headband top
  if (engraving) {
    const textTex = createEngravingTexture(engraving);
    const badgeGeo = new THREE.PlaneGeometry(1.0, 0.25);
    const badgeMat = new THREE.MeshBasicMaterial({ map: textTex, transparent: true });
    const badge = new THREE.Mesh(badgeGeo, badgeMat);
    badge.position.set(0, 1.6 + (explode ? 0.5 : 0), 0);
    badge.rotation.x = -Math.PI / 2;
    g.add(badge);
  }

  g.scale.setScalar(1.0);
  return g;
}

// ----------------------------------------------------
// BUILD PC CASE MODEL (WITH GLASS TINT & MULTI-ZONE RGB)
// ----------------------------------------------------
function buildCase(bodyColor, defaultRgbColor, engraving = '', explode = false, caseOpts = {}) {
  const g = new THREE.Group();

  const {
    glassTint = 'smoked', // 'smoked' | 'crystal' | 'mirror'
    caseZones = {}
  } = caseOpts;

  const fanColor = new THREE.Color(caseZones.fanRgb || defaultRgbColor);
  const gpuColor = new THREE.Color(caseZones.gpuRgb || defaultRgbColor);
  const ioColor = new THREE.Color(caseZones.ioRgb || defaultRgbColor);

  // Steel Chassis Outer Frame
  const frameMat = new THREE.MeshStandardMaterial({ color: bodyColor, metalness: 0.65, roughness: 0.25 });
  const frameGeo = new THREE.BoxGeometry(1.8, 3.4, 2.2);
  const frame = new THREE.Mesh(frameGeo, frameMat);
  g.add(frame);

  // Glass Panel Tint Presets
  const glassTintPresets = {
    smoked: { color: 0x0a0c14, opacity: 0.45, transmission: 0.65, metalness: 0.9 },
    crystal: { color: 0xffffff, opacity: 0.15, transmission: 0.95, metalness: 0.1 },
    mirror: { color: 0x00e5ff, opacity: 0.6, transmission: 0.3, metalness: 0.95 }
  };
  const gPreset = glassTintPresets[glassTint] || glassTintPresets.smoked;

  const glassGeo = new THREE.PlaneGeometry(1.7, 3.2);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: gPreset.color,
    transparent: true,
    opacity: gPreset.opacity,
    metalness: gPreset.metalness,
    roughness: 0.05,
    transmission: gPreset.transmission,
    thickness: 0.3,
  });
  const glass = new THREE.Mesh(glassGeo, glassMat);
  glass.position.set(0.91 + (explode ? 0.8 : 0), 0, 0);
  glass.rotation.y = Math.PI / 2;
  g.add(glass);

  // Internal Triple RGB Fans
  const fanMat = new THREE.MeshBasicMaterial({ color: fanColor });
  for (const y of [-0.9, 0.1, 1.1]) {
    const fanGroup = new THREE.Group();
    const fanGeo = new THREE.TorusGeometry(0.28, 0.05, 12, 40);
    const fan = new THREE.Mesh(fanGeo, fanMat);
    fan.rotation.y = Math.PI / 2;
    fanGroup.add(fan);

    const coreGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.06, 16);
    const core = new THREE.Mesh(coreGeo, new THREE.MeshStandardMaterial({ color: 0x12141a }));
    core.rotation.z = Math.PI / 2;
    fanGroup.add(core);

    fanGroup.position.set(0.85, y, -0.7);
    if (explode) fanGroup.position.x += 0.3;
    g.add(fanGroup);
  }

  // Internal GPU Strip Glow
  const gpuGeo = new THREE.BoxGeometry(1.3, 0.28, 0.6);
  const gpuMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0c, metalness: 0.4 });
  const gpu = new THREE.Mesh(gpuGeo, gpuMat);
  gpu.position.set(0, -0.2, 0.5);
  g.add(gpu);

  const gpuGlowGeo = new THREE.BoxGeometry(1.32, 0.05, 0.62);
  const gpuGlow = new THREE.Mesh(gpuGlowGeo, new THREE.MeshBasicMaterial({ color: gpuColor }));
  gpuGlow.position.set(0, -0.06, 0.5);
  g.add(gpuGlow);

  // Front I/O Strip
  const ioStripGeo = new THREE.BoxGeometry(0.06, 3.3, 0.05);
  const ioStrip = new THREE.Mesh(ioStripGeo, new THREE.MeshBasicMaterial({ color: ioColor }));
  ioStrip.position.set(-0.95, 0, 1.05);
  g.add(ioStrip);

  // Laser Engraved Front PSU Shroud Badge
  if (engraving) {
    const textTex = createEngravingTexture(engraving);
    const badgeGeo = new THREE.PlaneGeometry(1.2, 0.3);
    const badgeMat = new THREE.MeshBasicMaterial({ map: textTex, transparent: true });
    const badge = new THREE.Mesh(badgeGeo, badgeMat);
    badge.position.set(0, -1.4, 1.11 + (explode ? 0.2 : 0));
    g.add(badge);
  }

  g.scale.setScalar(0.85);
  return g;
}

export function buildModel(category, bodyColorHex, rgbColorHex, engravingText = '', explodeMode = false, extraOpts = {}) {
  const bodyColor = new THREE.Color(bodyColorHex);

  switch (category) {
    case 'mouse': return buildMouse(bodyColor, rgbColorHex, engravingText, explodeMode, extraOpts);
    case 'keyboard': return buildKeyboard(bodyColor, rgbColorHex, engravingText, explodeMode, extraOpts);
    case 'headphones': return buildHeadphones(bodyColor, rgbColorHex, engravingText, explodeMode, extraOpts);
    case 'case': return buildCase(bodyColor, rgbColorHex, engravingText, explodeMode, extraOpts);
    default: return buildMouse(bodyColor, rgbColorHex, engravingText, explodeMode, extraOpts);
  }
}
