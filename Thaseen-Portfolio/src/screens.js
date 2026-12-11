// Eight generated motion screens. Each draws a looping scene into a 2D canvas.
// Palette: black / white / blazer blue only.
const C = {
  bg: '#171717', panel: '#1f1f1f', line: 'rgba(244,244,242,.14)', dim: '#9a9ca3',
  txt: '#f4f4f2', b: '#FFF21A', bb: '#FFF21A', bl: '#FFF21A', bm: '#A66BFF', bd: '#A66BFF',
};
const mono = (s) => `${s}px "Space Mono", monospace`;
const TAU = Math.PI * 2;

function frame(g, w, h) {
  g.fillStyle = C.bg; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, w, h);
  gr.addColorStop(0, 'rgba(166,107,255,.16)'); gr.addColorStop(1, 'rgba(166,107,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
}
function tag(g, w, h, text) {
  g.fillStyle = C.dim; g.font = mono(Math.max(9, h * 0.034)); g.textBaseline = 'top';
  g.fillText(text.toUpperCase(), w * 0.04, h * 0.05);
  g.fillStyle = C.b; g.beginPath(); g.arc(w - w * 0.06, h * 0.065, h * 0.012, 0, TAU); g.fill();
}

// 1. Robot arm on a teach path
function robot(g, w, h, t) {
  frame(g, w, h); tag(g, w, h, 'Robot cell · teach pendant');
  const bx = w * 0.3, by = h * 0.86, L1 = h * 0.36, L2 = h * 0.3;
  const px = w * 0.62 + Math.cos(t * 1.1) * w * 0.16, py = h * 0.42 + Math.sin(t * 2.2) * h * 0.1;
  // taught path
  g.strokeStyle = 'rgba(255,242,26,.35)'; g.setLineDash([6, 8]); g.lineWidth = 2; g.beginPath();
  for (let i = 0; i <= 64; i++) { const a = (i / 64) * TAU; const x = w * 0.62 + Math.cos(a) * w * 0.16, y = h * 0.42 + Math.sin(a * 2) * h * 0.1; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke(); g.setLineDash([]);
  // 2-link IK
  let dx = px - bx, dy = py - by, d = Math.min(Math.hypot(dx, dy), L1 + L2 - 2);
  const a0 = Math.atan2(dy, dx), k = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
  const ex = bx + Math.cos(a0 - k) * L1, ey = by + Math.sin(a0 - k) * L1;
  g.lineCap = 'round';
  g.strokeStyle = C.txt; g.lineWidth = h * 0.045; g.beginPath(); g.moveTo(bx, by); g.lineTo(ex, ey); g.stroke();
  g.strokeStyle = C.b; g.lineWidth = h * 0.035; g.beginPath(); g.moveTo(ex, ey); g.lineTo(px, py); g.stroke();
  g.fillStyle = C.panel; g.strokeStyle = C.txt; g.lineWidth = 2;
  g.fillRect(bx - w * 0.07, by, w * 0.14, h * 0.05); g.strokeRect(bx - w * 0.07, by, w * 0.14, h * 0.05);
  g.fillStyle = C.bb; g.beginPath(); g.arc(ex, ey, h * 0.02, 0, TAU); g.fill();
  g.fillStyle = C.txt; g.beginPath(); g.arc(px, py, h * 0.016, 0, TAU); g.fill();
  g.fillStyle = C.dim; g.font = mono(h * 0.032);
  g.fillText('FANUC / ABB   CYCLE TIME', w * 0.04, h * 0.92);
  g.fillStyle = C.b; g.fillRect(w * 0.5, h * 0.915, w * 0.3 * (0.75 + 0.25 * Math.cos(t * 0.5)), h * 0.025);
}

// 2. G-code scrolling
const GCODE = ['O1001 (VMC PROGRAM)', 'G90 G54 G17 G40 G80', 'T01 M06', 'S3200 M03', 'G00 X0 Y0', 'G43 H01 Z50.', 'G01 Z-4. F300', 'X42.5 Y18.', 'G02 X60. Y36. R17.5', 'G01 X80.', 'G00 Z50.', 'T02 M06', 'S2400 M03', 'G81 X20. Y20. Z-12. R2.', 'X40.', 'X60.', 'G80', 'M09', 'M05', 'G28 G91 Z0', 'M30'];
function gcode(g, w, h, t) {
  frame(g, w, h); tag(g, w, h, 'VMC · G-code');
  const lh = h * 0.062, fs = lh * 0.6, off = (t * 1.6) % 1, base = Math.floor(t * 1.6);
  g.font = mono(fs); g.textBaseline = 'middle';
  for (let i = -1; i < 11; i++) {
    const idx = (base + i) % GCODE.length, y = h * 0.2 + (i - off) * lh;
    const active = i === 4;
    if (active) { g.fillStyle = 'rgba(255,242,26,.18)'; g.fillRect(w * 0.03, y - lh / 2, w * 0.94, lh); }
    g.fillStyle = C.dim; g.fillText(String(((base + i) * 5 % 9990) + 10).padStart(4, '0'), w * 0.05, y);
    g.fillStyle = active ? C.bb : C.txt; g.fillText(GCODE[idx], w * 0.17, y);
  }
  // toolpath mini
  g.strokeStyle = C.b; g.lineWidth = 2; g.beginPath();
  for (let i = 0; i < 60; i++) { const a = i / 59 * Math.min(1, (t * 0.2) % 1.2); const x = w * 0.72 + a * w * 0.22, y = h * 0.78 + Math.sin(a * 14) * h * 0.06; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke();
}

// 3. Solar + wind charging a battery
function power(g, w, h, t) {
  frame(g, w, h); tag(g, w, h, 'Hybrid power · 12V');
  // sun panel
  g.save(); g.translate(w * 0.2, h * 0.38); g.fillStyle = C.bd; g.strokeStyle = C.bl; g.lineWidth = 2;
  g.transform(1, 0, -0.35, 1, 0, 0); g.fillRect(-w * 0.1, -h * 0.12, w * 0.2, h * 0.24); g.strokeRect(-w * 0.1, -h * 0.12, w * 0.2, h * 0.24);
  g.beginPath(); for (let i = 1; i < 4; i++) { g.moveTo(-w * 0.1 + i * w * 0.05, -h * 0.12); g.lineTo(-w * 0.1 + i * w * 0.05, h * 0.12); } g.stroke(); g.restore();
  // turbine
  const tx = w * 0.2, ty = h * 0.78; g.strokeStyle = C.txt; g.lineWidth = 3; g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx, ty + h * 0.14); g.stroke();
  for (let i = 0; i < 3; i++) { const a = t * 3 + i * TAU / 3; g.strokeStyle = C.bl; g.lineWidth = 4; g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx + Math.cos(a) * h * 0.13, ty + Math.sin(a) * h * 0.13); g.stroke(); }
  // flow lines
  const bx = w * 0.62, by = h * 0.5;
  g.strokeStyle = 'rgba(244,244,242,.2)'; g.lineWidth = 2;
  [[w * 0.3, h * 0.38], [w * 0.3, h * 0.78]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y); g.lineTo(bx - w * 0.08, by); g.stroke();
    const k = (t * 0.7) % 1; g.fillStyle = C.bb; g.beginPath(); g.arc(x + (bx - w * 0.08 - x) * k, y + (by - y) * k, 4, 0, TAU); g.fill(); });
  // battery
  g.strokeStyle = C.txt; g.lineWidth = 3; g.strokeRect(bx - w * 0.08, by - h * 0.1, w * 0.16, h * 0.2);
  const lvl = 0.45 + 0.4 * ((t * 0.12) % 1); g.fillStyle = C.b; g.fillRect(bx - w * 0.075, by + h * 0.095 - h * 0.19 * lvl, w * 0.15, h * 0.19 * lvl);
  g.fillStyle = C.txt; g.font = mono(h * 0.035); g.fillText('12V', bx - w * 0.03, by - h * 0.14);
  // inverter wave
  g.strokeStyle = C.bb; g.lineWidth = 2; g.beginPath();
  for (let i = 0; i <= 80; i++) { const x = w * 0.74 + i / 80 * w * 0.22, y = by + Math.sin(i / 80 * TAU * 2 - t * 4) * h * 0.08; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke(); g.fillStyle = C.dim; g.font = mono(h * 0.03); g.fillText('220V AC · 150W', w * 0.74, by + h * 0.14);
}

// 4. Die casting shot curve
function hpdc(g, w, h, t) {
  frame(g, w, h); tag(g, w, h, 'HPDC · shot profile');
  const x0 = w * 0.08, y0 = h * 0.82, W = w * 0.84, H = h * 0.55;
  g.strokeStyle = C.line; g.lineWidth = 1; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(x0, y0 - H * i / 4); g.lineTo(x0 + W, y0 - H * i / 4); g.stroke(); }
  const prog = (t * 0.25) % 1.15;
  g.strokeStyle = C.b; g.lineWidth = 3; g.beginPath();
  for (let i = 0; i <= 120; i++) { const u = i / 120; if (u > prog) break; const v = u < 0.5 ? 0.25 + u * 0.35 : u < 0.62 ? 0.42 + (u - 0.5) * 4.3 : 0.94 - (u - 0.62) * 0.3 + Math.sin(u * 40) * 0.015; const x = x0 + u * W, y = y0 - Math.min(v, 1) * H; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke();
  // die halves
  const gap = Math.abs(Math.sin(t * 0.8)) * w * 0.05; g.fillStyle = C.panel; g.strokeStyle = C.txt; g.lineWidth = 2;
  g.fillRect(w * 0.08, h * 0.12, w * 0.12 - gap / 2, h * 0.14); g.strokeRect(w * 0.08, h * 0.12, w * 0.12 - gap / 2, h * 0.14);
  g.fillRect(w * 0.22 + gap / 2, h * 0.12, w * 0.12, h * 0.14); g.strokeRect(w * 0.22 + gap / 2, h * 0.12, w * 0.12, h * 0.14);
  g.fillStyle = C.dim; g.font = mono(h * 0.03); g.fillText('PLANT 1 · PLANT 2', w * 0.45, h * 0.17);
}

// 5. Arduino V/I monitor with LCD
function meter(g, w, h, t) {
  frame(g, w, h); tag(g, w, h, 'Arduino Uno · monitor');
  const lx = w * 0.12, ly = h * 0.24, lw = w * 0.76, lh = h * 0.34;
  g.fillStyle = C.bd; g.fillRect(lx, ly, lw, lh); g.fillStyle = C.bg; g.fillRect(lx + 10, ly + 10, lw - 20, lh - 20);
  g.fillStyle = C.bl; g.font = mono(h * 0.07); g.textBaseline = 'top';
  const v = 0.55 + Math.sin(t * 0.9) * 0.12, a = 0.4 + Math.sin(t * 1.7) * 0.15;
  g.fillText('V', lx + 22, ly + 22); g.fillText('I', lx + 22, ly + lh * 0.52);
  g.fillStyle = C.b; g.fillRect(lx + 70, ly + 26, (lw - 100) * v, h * 0.05); g.fillRect(lx + 70, ly + lh * 0.52 + 4, (lw - 100) * a, h * 0.05);
  // live trace
  g.strokeStyle = C.b; g.lineWidth = 2; g.beginPath();
  for (let i = 0; i <= 90; i++) { const x = w * 0.12 + i / 90 * w * 0.76, y = h * 0.82 - (0.5 + 0.2 * Math.sin(i / 9 + t * 2) + 0.1 * Math.sin(i / 3.3 + t * 5)) * h * 0.2; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke(); g.fillStyle = C.dim; g.font = mono(h * 0.03); g.fillText('REAL-TIME VOLTAGE AND CURRENT', lx, h * 0.9);
}

// 6. Single-line diagram
function sld(g, w, h, t) {
  frame(g, w, h); tag(g, w, h, 'Single-line diagram');
  g.strokeStyle = C.txt; g.lineWidth = 2; const cx = w / 2;
  const nodes = [[cx, h * 0.22, 'SUPPLY'], [cx, h * 0.4, 'MCB'], [cx, h * 0.58, 'DB']];
  g.beginPath(); g.moveTo(cx, h * 0.15); g.lineTo(cx, h * 0.58); g.stroke();
  [-0.28, 0, 0.28].forEach((o) => { g.beginPath(); g.moveTo(cx, h * 0.58); g.lineTo(cx + w * o, h * 0.58); g.lineTo(cx + w * o, h * 0.8); g.stroke(); g.fillStyle = C.panel; g.fillRect(cx + w * o - w * 0.05, h * 0.8, w * 0.1, h * 0.08); g.strokeRect(cx + w * o - w * 0.05, h * 0.8, w * 0.1, h * 0.08); });
  nodes.forEach(([x, y, l]) => { g.fillStyle = C.panel; g.fillRect(x - w * 0.07, y - h * 0.035, w * 0.14, h * 0.07); g.strokeRect(x - w * 0.07, y - h * 0.035, w * 0.14, h * 0.07); g.fillStyle = C.txt; g.font = mono(h * 0.03); g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(l, x, y); });
  g.textAlign = 'left';
  const k = (t * 0.45) % 1; const py = h * 0.15 + k * (h * 0.65);
  g.fillStyle = C.bb; g.beginPath(); g.arc(cx, Math.min(py, h * 0.58), 6, 0, TAU); g.fill();
  [-0.28, 0, 0.28].forEach((o) => { if (py > h * 0.58) { g.beginPath(); g.arc(cx + w * o, py, 5, 0, TAU); g.fill(); } });
}

// 7. Cycle time bars shrinking
function cycle(g, w, h, t) {
  frame(g, w, h); tag(g, w, h, 'Cycle time');
  const rows = ['LOAD', 'MACHINE', 'ROBOT', 'SPRAY', 'UNLOAD'];
  rows.forEach((r, i) => {
    const y = h * 0.2 + i * h * 0.13, base = [0.28, 0.9, 0.55, 0.4, 0.3][i];
    const cur = base * (0.82 + 0.18 * Math.cos(t * 0.8 + i)); g.fillStyle = C.dim; g.font = mono(h * 0.03); g.textBaseline = 'middle'; g.fillText(r, w * 0.04, y + h * 0.035);
    g.fillStyle = 'rgba(244,244,242,.1)'; g.fillRect(w * 0.24, y, w * 0.7 * base, h * 0.07);
    g.fillStyle = i === 1 || i === 2 ? C.b : C.bl; g.fillRect(w * 0.24, y, w * 0.7 * cur, h * 0.07);
  });
  g.fillStyle = C.txt; g.font = mono(h * 0.034); g.fillText('SHORTER BARS, MORE PARTS', w * 0.04, h * 0.9);
}

// 8. Toolbox talk checklist
function safety(g, w, h, t) {
  frame(g, w, h); tag(g, w, h, 'Toolbox talk · 5S');
  const items = ['Sort', 'Set in order', 'Shine', 'Standardize', 'Sustain'];
  const n = Math.floor((t * 0.8) % 7);
  items.forEach((s, i) => {
    const y = h * 0.2 + i * h * 0.13, on = i < n;
    g.strokeStyle = C.txt; g.lineWidth = 2; g.strokeRect(w * 0.08, y, h * 0.08, h * 0.08);
    if (on) { g.strokeStyle = C.b; g.lineWidth = 4; g.beginPath(); g.moveTo(w * 0.08 + h * 0.015, y + h * 0.04); g.lineTo(w * 0.08 + h * 0.035, y + h * 0.06); g.lineTo(w * 0.08 + h * 0.07, y + h * 0.015); g.stroke(); }
    g.fillStyle = on ? C.txt : C.dim; g.font = `${h * 0.06}px "Newsreader Variable", serif`; g.textBaseline = 'middle'; g.fillText(s, w * 0.08 + h * 0.13, y + h * 0.04);
  });
}

export const DRAWERS = { robot, gcode, power, hpdc, meter, sld, cycle, safety };
export const ORDER = ['robot', 'gcode', 'power', 'hpdc', 'meter', 'sld', 'cycle', 'safety'];
