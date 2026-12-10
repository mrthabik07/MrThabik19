import gsap from 'gsap';
import { PROJECTS, ME } from './data.js';
import { state, $, $$, chapterY, scrollToY } from './state.js';

const ARROW = '<svg viewBox="0 0 20 20"><path d="M5 15 15 5M7 5h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const sine = (x0, x1, amp, cyc, mid) => { let d = ''; for (let i = 0; i <= 60; i++) { const x = x0 + (x1 - x0) * i / 60; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (mid - Math.sin(i / 60 * Math.PI * 2 * cyc) * amp).toFixed(1); } return d; };

const SCENES = [
  [ // Hybrid Power System
    `<p class="sc-t">Dual-source charging</p><div class="row2">
      <div class="card a"><svg class="svgfig" viewBox="0 0 120 56"><path d="M18 50 30 8H112L100 50Z" fill="#2f66b8"/><path d="M42 50 54 8M66 50 78 8M90 50 102 8M24 29H106" stroke="#a3c4f1" stroke-width="1.5" fill="none"/></svg><b>Solar PV</b><span>12V panel</span></div>
      <div class="card a"><svg class="svgfig" viewBox="0 0 120 56"><g class="blades" style="transform-origin:60px 24px"><path d="M60 24V2M60 24 79 35M60 24 41 35" stroke="#0a0b0f" stroke-width="4" stroke-linecap="round"/></g><path d="M60 24V54" stroke="#4f88d8" stroke-width="4"/></svg><b>Wind turbine</b><span>12V DC motor</span></div></div>
     <div class="card a"><span>12V battery charging</span><div class="meterbar"><i class="fill"></i></div></div>`,
    `<p class="sc-t">MOSFET inverter · 150W</p><div class="card a"><svg class="svgfig" viewBox="0 0 320 70"><path class="draw" d="M0 35H70" stroke="#4f88d8" stroke-width="3" fill="none"/><path class="draw" d="${sine(80, 320, 24, 3.5, 35)}" stroke="#0a0b0f" stroke-width="3" fill="none"/></svg></div>
     <div class="row2"><div class="card a"><b>12V DC</b><span>Battery in</span></div><div class="card a"><b>220V AC</b><span>Inverter out</span></div></div><p class="callout a">10W LED load running</p>`,
    `<p class="sc-t">Arduino Uno · LCD</p><div class="code a"><div><span class="k">VOLTAGE</span></div><div class="meterbar"><i class="m1"></i></div><div style="margin-top:6px"><span class="k">CURRENT</span></div><div class="meterbar"><i class="m2"></i></div></div>
     <div class="card a"><svg class="svgfig" viewBox="0 0 320 60"><path class="draw" d="${sine(0, 320, 12, 4, 30).replace(/L/g, 'L')}" stroke="#4f88d8" stroke-width="3" fill="none"/></svg><span>Real-time voltage and current</span></div>`,
  ],
  [ // Cycle time
    `<p class="sc-t">VMC program · G-code and M-code</p><div class="code"><div class="a"><span class="k">G90 G54</span> G17 G40</div><div class="a"><span class="k">T01</span> M06</div><div class="a">S<span class="k">3200</span> M03</div><div class="a"><span class="k">G43</span> H01 Z50.</div><div class="a">G01 Z-4. F300</div><div class="a"><span class="k">G02</span> X60. Y36.</div><div class="a">M09 M05 <span class="k">M30</span></div></div>`,
    `<p class="sc-t">Robot path · teach pendant</p><div class="card a"><svg class="svgfig" viewBox="0 0 320 120"><path class="draw" d="M20 90C70 90 70 20 130 30S200 100 250 60 300 30 300 30" stroke="#2f66b8" stroke-width="3" fill="none"/><g class="pts"><circle cx="20" cy="90" r="6"/><circle cx="130" cy="30" r="6"/><circle cx="250" cy="60" r="6"/><circle cx="300" cy="30" r="6"/></g></svg><span>FANUC and ABB · edited on the pendant</span></div>`,
    `<p class="sc-t">Cycle time</p><div class="card a"><span>Before</span><div class="meterbar"><i style="background:#0a0b0f"></i></div><span>After</span><div class="meterbar"><i class="after"></i></div></div><p class="callout a">Handling process improved</p>`,
  ],
  [ // Running the shift
    `<p class="sc-t">The shift</p><div class="dotsgrid">${Array.from({ length: 26 }, (_, i) => `<i class="${i < 2 ? 'o' : ''}"></i>`).join('')}</div><div class="row2"><div class="card a"><b>2</b><span>OPED engineers</span></div><div class="card a"><b>24</b><span>Production operators</span></div></div>`,
    `<p class="sc-t">Toolbox talk · 5S</p><div class="chk">${['Sort', 'Set in order', 'Shine', 'Standardize', 'Sustain'].map((s) => `<div class="a"><i></i>${s}</div>`).join('')}</div>`,
    `<p class="sc-t">Plant 1 and Plant 2</p><div class="card a"><svg class="svgfig" viewBox="0 0 320 100"><path class="draw" d="M0 14C60 18 90 40 140 52S230 80 320 88" stroke="#2f66b8" stroke-width="3" fill="none"/></svg><span>Line breakdown time</span></div><p class="callout a">Stoppages resolved with technicians</p>`,
  ],
];
const URLS = ['Hybrid Power System · model', 'VMC and robot programs', 'Plant 1 · Plant 2 shift'];

export function initCore() {
  const stage = $('#coreStage'), tabs = $('#coreTabs');
  PROJECTS.forEach((p, i) => {
    const el = document.createElement('div'); el.className = 'proj'; el.dataset.i = i;
    el.innerHTML = `<div class="p-left"><p class="mono p-kind">${p.kind}</p><h2 class="p-name">${p.name}</h2><p class="p-hook">${p.hook}</p>
      <div class="beats">${p.beats.map((b) => `<div class="beat"><p class="mono">${b[0]}</p><p>${b[1]}</p></div>`).join('')}</div>
      <div class="dots"><i></i><i></i><i></i></div><p class="mono p-stack">${p.stack}</p>
      <a class="gh" href="${ME.github}" target="_blank" rel="noopener"><span>View on GitHub</span><i>${ARROW}</i></a></div>
      <div class="p-right"><div class="glow"></div><div class="win"><div class="win-bar"><i></i><i></i><i></i><span class="url">${URLS[i]}</span></div><div class="win-body">${SCENES[i].map((s) => `<div class="scene">${s}</div>`).join('')}</div></div></div>`;
    stage.appendChild(el);
    const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<b>0${i + 1}</b>${p.name}`; b.addEventListener('click', () => scrollToY(chapterY('projects', (i * 1.5 + 0.35) / 6)));
    tabs.appendChild(b);
  });
}

export function buildCore() {
  if (state.reduced) return;
  const u = 1 / 6, projs = $$('.proj'), tabBtns = $$('#coreTabs button');
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#projects', start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true,
    onUpdate: (s) => { const i = Math.min(2, Math.max(0, Math.floor((s.progress + 0.02 * u) / (1.5 * u)))); $('#coreCount').textContent = `0${i + 1} / 03`; tabBtns.forEach((b, k) => b.classList.toggle('on', k === i)); } } });
  gsap.set(projs, { opacity: 0, transformPerspective: 1400 });
  projs.forEach((el, i) => {
    const T = i * 1.5 * u, beats = $$('.beat', el), dots = $$('.dots i', el), scenes = $$('.scene', el);
    // swap in / out
    if (i === 0) tl.fromTo(el, { opacity: 0, y: 70, rotationX: -8 }, { opacity: 1, y: 0, rotationX: 0, duration: 0.1 * u, ease: 'power2.out' }, 0);
    else tl.fromTo(el, { opacity: 0, y: 90, rotationX: -9 }, { opacity: 1, y: 0, rotationX: 0, duration: 0.3 * u, ease: 'power2.out' }, T - 0.05 * u);
    if (i < 2) tl.to(el, { opacity: 0, y: -80, rotationX: 7, duration: 0.25 * u, ease: 'power2.in' }, T + 1.5 * u - 0.3 * u);
    // beats crossfade, dots, scenes
    beats.forEach((b, k) => {
      const t0 = T + k * 0.5 * u + (k ? 0 : 0.05 * u);
      tl.fromTo(b, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.1 * u, ease: 'power2.out' }, k ? t0 : T + 0.02 * u);
      if (k < 2) tl.to(b, { opacity: 0, y: -10, duration: 0.08 * u }, T + (k + 1) * 0.5 * u - 0.03 * u);
      if (k === 2) tl.to(b, { opacity: 1, duration: 0.0001 }, T + 1.5 * u - 0.3 * u);
      tl.to(dots[k], { width: 24, backgroundColor: '#84afe5', duration: 0.06 * u }, t0);
      // scene in / out
      const sc = scenes[k], st = T + k * 0.5 * u + 0.02 * u;
      tl.fromTo(sc, { opacity: 0 }, { opacity: 1, duration: 0.08 * u }, st);
      if (k < 2) tl.to(sc, { opacity: 0, duration: 0.06 * u }, T + (k + 1) * 0.5 * u - 0.03 * u);
      const kids = $$('.a', sc);
      if (kids.length) tl.fromTo(kids, { opacity: 0, y: 14 }, { opacity: 1, y: 0, stagger: 0.04 * u, duration: 0.1 * u, ease: 'power2.out' }, st + 0.03 * u);
      $$('.draw', sc).forEach((d) => { const len = d.getTotalLength ? d.getTotalLength() : 400; gsap.set(d, { strokeDasharray: len, strokeDashoffset: len }); tl.to(d, { strokeDashoffset: 0, duration: 0.3 * u, ease: 'power1.inOut' }, st + 0.06 * u); });
      $$('.fill', sc).forEach((d) => tl.fromTo(d, { scaleX: 0.08 }, { scaleX: 0.78, duration: 0.4 * u }, st + 0.05 * u));
      $$('.blades', sc).forEach((d) => tl.fromTo(d, { rotation: 0 }, { rotation: 540, duration: 0.45 * u }, st));
      $$('.m1', sc).forEach((d) => tl.fromTo(d, { scaleX: 0.15 }, { scaleX: 0.72, duration: 0.3 * u }, st + 0.05 * u));
      $$('.m2', sc).forEach((d) => tl.fromTo(d, { scaleX: 0.1 }, { scaleX: 0.46, duration: 0.3 * u }, st + 0.08 * u));
      $$('.after', sc).forEach((d) => tl.fromTo(d, { scaleX: 1 }, { scaleX: 0.62, duration: 0.3 * u, ease: 'power2.inOut' }, st + 0.12 * u));
      $$('.dotsgrid i', sc).forEach((d, di, all) => tl.fromTo(d, { scale: 0 }, { scale: 1, duration: 0.05 * u, ease: 'back.out(2)' }, st + 0.02 * u + di * 0.008 * u));
      $$('.chk i', sc).forEach((d, di) => tl.fromTo(d, { '--ck': 0 }, { '--ck': 1, duration: 0.05 * u }, st + 0.1 * u + di * 0.07 * u));
      $$('.pts circle', sc).forEach((d, di) => { d.style.fill = '#84afe5'; d.style.stroke = '#0a0b0f'; tl.fromTo(d, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.05 * u, ease: 'back.out(3)' }, st + 0.08 * u + di * 0.08 * u); });
    });
  });
  tl.to({}, { duration: 0.0001 }, 1);
}
