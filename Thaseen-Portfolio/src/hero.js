import * as THREE from 'three';
import { DRAWERS, ORDER } from './screens.js';
import { state, $ } from './state.js';

export function initHero() {
  const canvas = $('#ring');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { return { render() {} }; }
  const mobile = state.mobile();
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(mobile ? 70 : 58, 1, 0.1, 100);
  const R = 10;
  camera.position.set(0, 0, R * 0.42);
  camera.lookAt(0, 0, -R);

  const count = mobile ? 5 : 8;
  const tw = mobile ? 384 : 640, th = Math.round(tw * 9 / 16);
  const ring = new THREE.Group();
  scene.add(ring);
  const slot = (Math.PI * 2) / count, span = slot * 0.8;
  const height = R * span * 9 / 16;
  const screens = [];
  for (let i = 0; i < count; i++) {
    const cv = document.createElement('canvas'); cv.width = tw; cv.height = th;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping; tex.repeat.x = -1; tex.offset.x = 1; tex.anisotropy = 4;
    const geo = new THREE.CylinderGeometry(R, R, height, 28, 1, true, i * slot - span / 2 + Math.PI, span);
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, color: 0xd0d4dc, transparent: true, opacity: 1 });
    ring.add(new THREE.Mesh(geo, mat));
    screens.push({ cv, g: cv.getContext('2d'), tex, name: ORDER[i % ORDER.length] });
  }

  function size() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  size();
  new ResizeObserver(size).observe(canvas);

  let t = 0, last = performance.now(), acc = 0;
  function drawScreens() {
    for (const s of screens) { DRAWERS[s.name](s.g, tw, th, t * 1.35); s.tex.needsUpdate = true; }
  }
  drawScreens();
  function render(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!state.heroActive || state.reduced) return;
    t += dt; acc += dt;
    ring.rotation.y -= dt * 0.1;
    if (acc > 1 / 30) { acc = 0; drawScreens(); }
    renderer.render(scene, camera);
  }
  renderer.render(scene, camera);
  return { render };
}
