import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS } from './data.js';
import { state, $ } from './state.js';

const canvas = $('#balls'), ctx = canvas.getContext('2d');
let W = 0, H = 0, dpr = 1, balls = [], active = false, started = false, acc = 0;
const ptr = { x: -999, y: -999, vx: 0, vy: 0, down: false, drag: null, over: false, type: 'mouse' };
const STEP = 1 / 60, E = 0.38;
const TONES = {
  k: { fill: ['#4a4e59', '#14161c', '#07080c'], text: '#f4f4f2', edge: 'rgba(0,0,0,0)' },
  b: { fill: ['#c6dbf6', '#84afe5', '#4f88d8'], text: '#07080c', edge: 'rgba(0,0,0,0)' },
  w: { fill: ['#ffffff', '#fbfbfa', '#e3e7ee'], text: '#0a0b0f', edge: 'rgba(10,11,15,.28)' },
};

function measure() {
  const r = canvas.getBoundingClientRect();
  dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height;
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
}

function wrap(label) {
  const words = label.split(' ');
  if (words.length === 1) return [label];
  let best = [label], bestW = Infinity;
  const m = document.createElement('canvas').getContext('2d'); m.font = '500 100px "Inter Tight Variable", sans-serif';
  for (let s = 1; s < words.length; s++) {
    const lines = [words.slice(0, s).join(' '), words.slice(s).join(' ')];
    const w = Math.max(...lines.map((l) => m.measureText(l).width));
    if (w < bestW) { bestW = w; best = lines; }
  }
  const single = m.measureText(label).width;
  return single < bestW * 1.15 && label.length < 9 ? [label] : best;
}

function build() {
  measure();
  const m = document.createElement('canvas').getContext('2d'); m.font = '500 100px "Inter Tight Variable", sans-serif';
  const rel = SKILLS.map(([t]) => { const lines = wrap(t); const lw = Math.max(...lines.map((l) => m.measureText(l).width)) / 100; return { lines, lw, rel: 0.62 + lw * 0.42 + (lines.length - 1) * 0.05 }; });
  const area = W * H * (state.mobile() ? 0.33 : 0.44);
  const sum = rel.reduce((a, r) => a + Math.PI * r.rel * r.rel, 0);
  const k = Math.sqrt(area / sum);
  const old = balls;
  balls = SKILLS.map(([t, tone], i) => {
    const r = rel[i].rel * k;
    // font fit: widest line must fit inside ~1.62r, all lines within ~1.35r height
    const n = rel[i].lines.length;
    const fs = Math.max(8, Math.min(r * 0.4, (r * 1.62) / rel[i].lw, (r * 1.35) / (n * 1.12)));
    return { t, tone, r, lines: rel[i].lines, fs, m: r * r, x: W * (0.1 + Math.random() * 0.8), y: -r - Math.random() * H * 1.1, vx: (Math.random() - 0.5) * 3, vy: Math.random() * 2, drag: false };
  });
  if (started) { for (let i = 0; i < 360; i++) step(); }
}

function step() {
  const g = Math.max(0.35, H * 0.00075);
  for (const b of balls) {
    if (b.drag) continue;
    b.vy += g; b.vx *= 0.999; b.x += b.vx; b.y += b.vy;
    if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * E; }
    if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * E; }
    if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * E; b.vx *= 0.97; if (Math.abs(b.vy) < g * 1.5) b.vy = 0; }
  }
  // cursor / finger pushes balls aside
  if (ptr.over && !ptr.drag) {
    const cr = ptr.type === 'touch' ? 0 : 34;
    for (const b of balls) {
      if (b.drag) continue;
      const dx = b.x - ptr.x, dy = b.y - ptr.y, d = Math.hypot(dx, dy), min = b.r + cr;
      if (d < min && d > 0.001) { const nx = dx / d, ny = dy / d; b.x = ptr.x + nx * min; b.y = ptr.y + ny * min; b.vx += nx * 1.2 + ptr.vx * 0.35; b.vy += ny * 1.2 + ptr.vy * 0.35; }
    }
  }
  if (ptr.drag) { const b = ptr.drag; b.vx = (ptr.x - b.x) * 0.5; b.vy = (ptr.y - b.y) * 0.5; b.x += b.vx; b.y += b.vy; b.x = Math.min(W - b.r, Math.max(b.r, b.x)); b.y = Math.min(H - b.r, Math.max(b.r, b.y)); }
  for (let it = 0; it < 6; it++) {
    for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
      const a = balls[i], b = balls[j]; const dx = b.x - a.x, dy = b.y - a.y, min = a.r + b.r;
      if (dx * dx + dy * dy >= min * min) continue;
      const d = Math.hypot(dx, dy) || 0.001, nx = dx / d, ny = dy / d, ov = min - d;
      const wa = a.drag ? 0 : 1 / a.m, wb = b.drag ? 0 : 1 / b.m, ws = wa + wb || 1;
      a.x -= nx * ov * wa / ws; a.y -= ny * ov * wa / ws; b.x += nx * ov * wb / ws; b.y += ny * ov * wb / ws;
      const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (vn < 0) { const jn = -(1 + E) * vn / ws; a.vx -= jn * wa * nx; a.vy -= jn * wa * ny; b.vx += jn * wb * nx; b.vy += jn * wb * ny; }
    }
    for (const b of balls) { if (b.x < b.r) b.x = b.r; if (b.x > W - b.r) b.x = W - b.r; if (b.y > H - b.r) b.y = H - b.r; }
  }
  ptr.vx *= 0.8; ptr.vy *= 0.8;
}

function draw() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  for (const b of balls) {
    if (b.y + b.r < 0) continue;
    const T = TONES[b.tone];
    const gr = ctx.createRadialGradient(b.x - b.r * 0.38, b.y - b.r * 0.42, b.r * 0.06, b.x, b.y, b.r);
    gr.addColorStop(0, T.fill[0]); gr.addColorStop(0.55, T.fill[1]); gr.addColorStop(1, T.fill[2]);
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
    if (T.edge !== 'rgba(0,0,0,0)') { ctx.strokeStyle = T.edge; ctx.lineWidth = 1; ctx.stroke(); }
    // gloss
    ctx.save(); ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.clip();
    const hl = ctx.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.5, 0, b.x - b.r * 0.35, b.y - b.r * 0.5, b.r * 0.55);
    hl.addColorStop(0, b.tone === 'k' ? 'rgba(255,255,255,.22)' : 'rgba(255,255,255,.7)'); hl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hl; ctx.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2); ctx.restore();
    ctx.fillStyle = T.text; ctx.font = `500 ${b.fs}px "Inter Tight Variable", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const lh = b.fs * 1.12, y0 = b.y - ((b.lines.length - 1) * lh) / 2;
    b.lines.forEach((l, i) => ctx.fillText(l, b.x, y0 + i * lh));
  }
}

function pos(e) { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
function hit(x, y) { for (let i = balls.length - 1; i >= 0; i--) { const b = balls[i]; if (Math.hypot(b.x - x, b.y - y) < b.r) return b; } return null; }
function grab(x, y, type) { const b = hit(x, y); ptr.type = type; ptr.x = x; ptr.y = y; if (b) { ptr.drag = b; b.drag = true; canvas.classList.add('grab'); } return b; }
function release() { if (ptr.drag) { ptr.drag.drag = false; ptr.drag = null; } canvas.classList.remove('grab'); }
function move(x, y) { ptr.vx = x - ptr.x; ptr.vy = y - ptr.y; ptr.x = x; ptr.y = y; }

export function initSkills() {
  const ul = $('#skillsList'); SKILLS.forEach(([t]) => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
  build();
  new ResizeObserver(() => { const r = canvas.getBoundingClientRect(); if (Math.abs(r.width - W) > 2 || (!state.mobile() && Math.abs(r.height - H) > 2)) build(); }).observe(canvas);
  if (state.reduced) { started = true; build(); draw(); document.fonts.ready.then(() => { build(); draw(); }); return; }

  canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; ptr.over = true; ptr.type = 'mouse'; const [x, y] = pos(e); move(x, y); });
  canvas.addEventListener('pointerleave', () => { if (!ptr.drag) ptr.over = false; });
  canvas.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') return; const [x, y] = pos(e); grab(x, y, 'mouse'); canvas.setPointerCapture(e.pointerId); });
  addEventListener('pointerup', (e) => { if (e.pointerType !== 'touch') release(); });
  canvas.addEventListener('touchstart', (e) => { const t = e.touches[0], [x, y] = pos(t); if (grab(x, y, 'touch')) { e.preventDefault(); ptr.over = false; } }, { passive: false });
  canvas.addEventListener('touchmove', (e) => { if (!ptr.drag) return; e.preventDefault(); const t = e.touches[0], [x, y] = pos(t); move(x, y); }, { passive: false });
  addEventListener('touchend', release); addEventListener('touchcancel', release);

  gsap.ticker.add((_, dt) => {
    if (!active || !started) return;
    acc += Math.min(dt / 1000, 0.1);
    while (acc >= STEP) { step(); acc -= STEP; }
    draw();
  });
  document.fonts.ready.then(() => { build(); });
}

export function buildSkills() {
  if (state.reduced) return;
  ScrollTrigger.create({ trigger: '#skills', start: 'top bottom', end: 'bottom top', onToggle: (s) => { active = s.isActive; } });
  ScrollTrigger.create({ trigger: '#skills', start: 'top 14%', once: true, onEnter: () => { started = true; build(); } });
}
