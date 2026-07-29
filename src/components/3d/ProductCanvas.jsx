import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { buildModel } from './ModelBuilder';

export const ProductCanvas = ({
  category = 'mouse',
  bodyColor = '#0a0a0c',
  rgbColor = '#00e5ff',
  engraving = '',
  lightingEnv = 'cyber', // 'cyber' | 'studio' | 'space'
  autoRotate = true,
  explodeMode = false,
  extraOpts = {}
}) => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const modelRef = useRef(null);
  const cameraRef = useRef(null);
  const lightsRef = useRef({});
  const rotationState = useRef({ rotY: 0.6, rotX: -0.15, targetRotY: 0.6, targetRotX: -0.15 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 6.5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    rendererRef.current = renderer;

    // Clean container before appending
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lights Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x00e5ff, 2.5, 20);
    rimLight.position.set(-4, 2, -4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xb026ff, 1.5, 20);
    fillLight.position.set(4, -2, -3);
    scene.add(fillLight);

    lightsRef.current = { ambientLight, keyLight, rimLight, fillLight };

    // Initial Model Build
    const model = buildModel(category, bodyColor, rgbColor, engraving, explodeMode, extraOpts);
    scene.add(model);
    modelRef.current = model;

    // Mouse Interaction
    let dragging = false;
    let lastX = 0, lastY = 0;
    const canvasEl = renderer.domElement;

    const onPointerDown = (e) => {
      dragging = true;
      lastX = e.clientX || (e.touches && e.touches[0].clientX);
      lastY = e.clientY || (e.touches && e.touches[0].clientY);
      canvasEl.style.cursor = 'grabbing';
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const clientY = e.clientY || (e.touches && e.touches[0].clientY);
      const dx = clientX - lastX;
      const dy = clientY - lastY;
      lastX = clientX;
      lastY = clientY;

      rotationState.current.targetRotY += dx * 0.01;
      rotationState.current.targetRotX = Math.max(-1, Math.min(1, rotationState.current.targetRotX + dy * 0.008));
    };

    const onPointerUp = () => {
      dragging = false;
      canvasEl.style.cursor = 'grab';
    };

    canvasEl.style.cursor = 'grab';
    canvasEl.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    canvasEl.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    const onWheel = (e) => {
      e.preventDefault();
      camera.position.z = Math.max(3, Math.min(10, camera.position.z + e.deltaY * 0.005));
    };
    canvasEl.addEventListener('wheel', onWheel, { passive: false });

    // Window Resize Listener
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (autoRotate && !dragging) {
        rotationState.current.targetRotY += 0.005;
      }
      rotationState.current.rotY += (rotationState.current.targetRotY - rotationState.current.rotY) * 0.1;
      rotationState.current.rotX += (rotationState.current.targetRotX - rotationState.current.rotX) * 0.1;

      if (modelRef.current) {
        modelRef.current.rotation.y = rotationState.current.rotY;
        modelRef.current.rotation.x = rotationState.current.rotX;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      canvasEl.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      canvasEl.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      canvasEl.removeEventListener('wheel', onWheel);

      if (renderer) {
        renderer.dispose();
        if (canvasEl.parentNode) canvasEl.parentNode.removeChild(canvasEl);
      }
    };
  }, [category]);

  // Update Model mesh on property changes
  useEffect(() => {
    if (!sceneRef.current) return;
    const scene = sceneRef.current;

    if (modelRef.current) {
      scene.remove(modelRef.current);
      modelRef.current.traverse((c) => {
        if (c.geometry) c.geometry.dispose();
        if (c.material) {
          if (Array.isArray(c.material)) c.material.forEach((m) => m.dispose());
          else c.material.dispose();
        }
      });
    }

    const newModel = buildModel(category, bodyColor, rgbColor, engraving, explodeMode, extraOpts);
    newModel.rotation.y = rotationState.current.rotY;
    newModel.rotation.x = rotationState.current.rotX;
    scene.add(newModel);
    modelRef.current = newModel;
  }, [category, bodyColor, rgbColor, engraving, explodeMode, JSON.stringify(extraOpts)]);

  // Update Lighting Preset Environment
  useEffect(() => {
    const lights = lightsRef.current;
    if (!lights.rimLight || !lights.fillLight) return;

    if (lightingEnv === 'cyber') {
      lights.rimLight.color.setHex(0x00e5ff);
      lights.fillLight.color.setHex(0xb026ff);
    } else if (lightingEnv === 'studio') {
      lights.rimLight.color.setHex(0xffffff);
      lights.fillLight.color.setHex(0xe0e0e0);
    } else if (lightingEnv === 'space') {
      lights.rimLight.color.setHex(0x39ff14);
      lights.fillLight.color.setHex(0xff003c);
    }
  }, [lightingEnv]);

  return <div ref={containerRef} className="canvas-container" />;
};
