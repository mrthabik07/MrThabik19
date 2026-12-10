import gsap from 'gsap';
import { FILMS } from './data.js';
import { DRAWERS } from './screens.js';
import { state, $, $$, clamp } from './state.js';

const reel = $('#reel');
const N = FILMS.length;
let films = [];
let f = 0, active = false, shown = -1;

export function initWork() {
  const mob = state.mobile();
  const w = mob ? 480 : 720, h = Math.round(w * 9 / 16);
  FILMS.forEach((fm, i) => {
    const el = document.createElement('div'); el.className = 'film';
    const scr = document.createElement('canvas'); scr.className = 'scr'; scr.width = w; scr.height = h;
    const ref = document.createElement('canvas'); ref.className = 'ref'; ref.width = w / 2; ref.height = h / 2;
    const cap = document.createElement('div'); cap.className = 'film-cap';
    cap.innerHTML = `<p class="mono">${fm.kind}</p><h3>${fm.title}</h3><p>${fm.line}</p>`;
    el.append(scr, ref, cap); reel.appendChild(el);
    films.push({ el, scr, ref, g: scr.getContext('2d'), gr: ref.getContext('2d'), draw: DRAWERS[fm.id], o: i * 3.1 });
  });
  const paint = (fi, t) => { fi.draw(fi.g, fi.scr.width, fi.scr.height, t + fi.o); fi.gr.drawImage(fi.scr, 0, 0, fi.ref.width, fi.ref.height); };
  films.forEach((fi) => paint(fi, 1.5));
  if (state.reduced) return;

  let acc = 0, clock = 0;
  gsap.ticker.add((_, dt) => {
    if (!active) return;
    clock += dt / 1000; acc += dt / 1000;
    if (acc < 1 / 30) return; acc = 0;
    films.forEach((fi, i) => { if (Math.abs(i - f) < 1.7) paint(fi, clock * 1.35); });
  });

  // lightbox
  const lb = $('#lightbox'), lc = $('#lbCanvas'), lg = lc.getContext('2d'); let lbRaf = 0;
  const closeLb = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); cancelAnimationFrame(lbRaf); state.lenis && state.lenis.start(); };
  $('#watch').addEventListener('click', () => {
    const i = Math.round(f); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); state.lenis && state.lenis.stop();
    $('#lbCap').textContent = FILMS[i].title;
    const t0 = performance.now();
    const loop = (now) => { films[i].draw(lg, 1280, 720, ((now - t0) / 1000) * 1.35 + films[i].o); lbRaf = requestAnimationFrame(loop); };
    lbRaf = requestAnimationFrame(loop);
  });
  $('#lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLb(); });
}

function setMeta(i) {
  if (i === shown) return; shown = i;
  const fm = FILMS[i];
  $('#workCount').textContent = `${String(i + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
  const box = $('.work-meta');
  gsap.fromTo(box, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', overwrite: true });
  $('#wKind').textContent = fm.kind; $('#wTitle').textContent = fm.title; $('#wLine').textContent = fm.line;
}

function layout() {
  const fw = films[0].el.offsetWidth, sp = fw * 1.34;
  films.forEach((fi, i) => {
    const u = i - f, a = Math.abs(u);
    const op = 1 - clamp((a - 1.25) / 0.7, 0, 1);
    const dim = 1 - clamp(a, 0, 1) * 0.35;
    gsap.set(fi.el, { x: u * sp, z: -Math.min(a, 2) * 150, rotationY: clamp(u, -1.4, 1.4) * 46, opacity: op, visibility: op < 0.01 ? 'hidden' : 'visible', filter: `brightness(${dim})` });
  });
  setMeta(clamp(Math.round(f), 0, N - 1));
}

export function buildWork() {
  if (state.reduced) return;
  f = 0; shown = -1; layout();
  ScrollTrigger_create();
}

import { ScrollTrigger } from 'gsap/ScrollTrigger';
function ScrollTrigger_create() {
  ScrollTrigger.create({ trigger: '#work', start: 'top bottom', end: 'bottom top', onToggle: (s) => { active = s.isActive; } });
  ScrollTrigger.create({ trigger: '#work', start: 'top top', end: 'bottom bottom', onUpdate: (s) => {
    f = clamp(s.progress / 0.78, 0, 1) * (N - 1); layout();
  } });
  // film one is already rising as the door fades
  gsap.fromTo(reel, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: '#work', start: () => 'top bottom-=' + innerHeight * 0.1, end: 'top top', scrub: true } });
  gsap.fromTo(['.work-head', '.work-meta'], { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: '#work', start: 'top 55%', end: 'top 5%', scrub: true } });
}
