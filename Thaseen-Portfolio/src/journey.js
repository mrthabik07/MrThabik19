import gsap from 'gsap';
import { JOURNEY } from './data.js';
import { state, $, $$ } from './state.js';

const SVGNS = 'http://www.w3.org/2000/svg';
const Y0 = 2021, SPAN = 6;
const ang = (y) => ((y - Y0) / SPAN) * 360;
const el = (n, a = {}) => { const e = document.createElementNS(SVGNS, n); Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
const C = 2 * Math.PI * 240;

export function initJourney() {
  const svg = $('#dial'); svg.innerHTML = '';
  svg.append(el('circle', { cx: 300, cy: 300, r: 240, fill: 'none', stroke: 'rgba(10,11,15,.22)', 'stroke-width': 2 }));
  svg.append(el('circle', { id: 'dialArc', cx: 300, cy: 300, r: 240, fill: 'none', stroke: '#ffffff', 'stroke-width': 7, 'stroke-linecap': 'round', transform: 'rotate(-90 300 300)', 'stroke-dasharray': C, 'stroke-dashoffset': C }));
  for (let i = 0; i < SPAN * 4; i++) {
    const a = (i / (SPAN * 4)) * Math.PI * 2 - Math.PI / 2, major = i % 4 === 0, r1 = major ? 214 : 226, r2 = 240 - 4;
    svg.append(el('line', { x1: 300 + Math.cos(a) * r1, y1: 300 + Math.sin(a) * r1, x2: 300 + Math.cos(a) * r2, y2: 300 + Math.sin(a) * r2, stroke: '#0a0b0f', 'stroke-width': major ? 2.4 : 1.2, opacity: major ? 1 : 0.55 }));
    if (major) { const t = el('text', { x: 300 + Math.cos(a) * 276, y: 300 + Math.sin(a) * 276 + 4, 'text-anchor': 'middle', 'font-family': 'Space Mono, monospace', 'font-size': 14, 'letter-spacing': '1.5', fill: '#0a0b0f' }); t.textContent = Y0 + i / 4; svg.append(t); }
  }
  const hand = el('g', { id: 'dialHand' });
  hand.append(el('line', { x1: 300, y1: 300, x2: 300, y2: 70, stroke: '#0a0b0f', 'stroke-width': 4, 'stroke-linecap': 'round' }), el('circle', { cx: 300, cy: 66, r: 9, fill: '#0a0b0f' }), el('circle', { cx: 300, cy: 300, r: 12, fill: '#0a0b0f' }));
  svg.append(hand);
  const box = $('#jText'); box.innerHTML = '';
  JOURNEY.forEach((m) => { const d = document.createElement('div'); d.className = 'jt'; d.innerHTML = `<p class="mono j-period">${m.period}</p><h3 class="j-title">${m.title}</h3><p class="j-place">${m.place}</p><p class="j-line">${m.line}</p>`; box.appendChild(d); });
}

export function buildJourney() {
  const items = $$('.jt'), hand = $('#dialHand'), arc = $('#dialArc'), yearEl = $('#dialYear');
  const setAngle = (a) => { gsap.set(hand, { rotation: a, svgOrigin: '300 300' }); arc.setAttribute('stroke-dashoffset', C * (1 - a / 360)); };
  if (state.reduced) { const last = JOURNEY[JOURNEY.length - 1]; setAngle(ang(last.year)); yearEl.textContent = last.label; items.forEach((i) => { i.style.gridArea = 'auto'; }); return; }
  const first = JOURNEY[0];
  setAngle(ang(first.year)); yearEl.textContent = first.label;
  gsap.set(items, { opacity: 0, y: 18 }); gsap.set(items[0], { opacity: 1, y: 0 });
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#journey', start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true } });
  const o = { a: ang(first.year), y: first.year };
  const upd = () => { setAngle(o.a); yearEl.textContent = Math.floor(o.y + 0.0001); };
  tl.to({}, { duration: 0.05 }, 0);
  JOURNEY.forEach((m, k) => {
    if (!k) return;
    const t = 0.03 + (k - 1) * 0.115;
    tl.to(o, { a: ang(m.year), y: m.year, duration: 0.07, ease: 'power2.inOut', onUpdate: upd }, t);
    tl.to(items[k - 1], { opacity: 0, y: -16, duration: 0.03 }, t);
    tl.fromTo(items[k], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.045, ease: 'power2.out' }, t + 0.025);
  });
  tl.to({}, { duration: 0.0001 }, 1);
}
