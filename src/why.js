import gsap from 'gsap';
import { state, $, $$ } from './state.js';

function fmt(v, d, s) { return (d ? v.toFixed(d) : Math.round(v).toString()) + (s || ''); }

export function buildWhy() {
  const ctrs = $$('.ctr b');
  if (state.reduced) {
    ctrs.forEach((b) => { b.textContent = fmt(+b.dataset.n, +b.dataset.d || 0, b.dataset.s); });
    return;
  }
  const vw = innerWidth, vh = innerHeight, mob = vw <= 800;
  const door = $('#door'), room = $('#about'), content = $('.door-content');
  const L = $('.leaf.l'), Rr = $('.leaf.r'), word = $('.why-word'), grid = $('.why-grid');
  const hint = $('#whyHint'), svg = $('#whyLines');
  const archH = mob ? vh * 0.56 : vh * 0.72;
  const archW = mob ? Math.min(vw * 0.64, 290) : Math.min(vw * 0.3, archH * 0.6);

  // connector lines (pixel viewBox so dash lengths are exact)
  svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
  svg.innerHTML = '';
  const cx = vw / 2, cy = vh / 2, r = archW / 2, ac = cy - archH / 2 + r, k = 0.7071;
  const anchors = [
    ['.ctr.tl', (b) => [b.right + 10, b.top + b.height * 0.42], [cx - r * k, ac - r * k]],
    ['.ctr.tr', (b) => [b.left - 10, b.top + b.height * 0.42], [cx + r * k, ac - r * k]],
    ['.ctr.bl', (b) => [b.right + 10, b.top + b.height * 0.42], [cx - archW / 2, cy + archH * 0.38]],
    ['.ctr.br', (b) => [b.left - 10, b.top + b.height * 0.42], [cx + archW / 2, cy + archH * 0.38]],
  ];
  const lines = anchors.map(([sel, f, end]) => {
    const sr = $('.why').getBoundingClientRect(); const r0 = $(sel).getBoundingClientRect(); const b = { left: r0.left - sr.left, right: r0.right - sr.left, top: r0.top - sr.top, height: r0.height }; const [x1, y1] = f(b);
    const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    ln.setAttribute('x1', x1); ln.setAttribute('y1', y1); ln.setAttribute('x2', end[0]); ln.setAttribute('y2', end[1]);
    svg.appendChild(ln);
    const len = Math.hypot(end[0] - x1, end[1] - y1); ln.style.strokeDasharray = len; ln.style.strokeDashoffset = len; ln.dataset.len = len;
    return ln;
  });

  gsap.set(door, { xPercent: -50, yPercent: -50, width: vw, height: vh, borderTopLeftRadius: 0, borderTopRightRadius: 0 });
  gsap.set([content, hint, word, grid], { opacity: 0 });
  gsap.set($$('.ctr'), { opacity: 0, y: 24 });
  gsap.set(room, { scale: 0.82, transformOrigin: '50% 50%' });
  const aboutParts = [$('.about-arch'), $('.cap'), ...$$('.about-r > *')];
  gsap.set(aboutParts, { opacity: 0, y: 36 });

  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#why', start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true } });
  const E = 'power2.inOut';
  // 1. panel shrinks into the arch
  tl.to(door, { width: archW, height: archH, borderTopLeftRadius: r, borderTopRightRadius: r, ease: E, duration: 0.11 }, 0)
    .to([word, grid], { opacity: 1, duration: 0.08 }, 0.04)
    .to(content, { opacity: 1, duration: 0.05 }, 0.08)
    .to(hint, { opacity: 1, duration: 0.05 }, 0.14)
    // 2. counters + lines
    .to($$('.ctr'), { opacity: 1, y: 0, stagger: 0.035, duration: 0.05, ease: 'power2.out' }, 0.14)
    .to(lines, { strokeDashoffset: 0, stagger: 0.03, duration: 0.07, ease: 'power1.inOut' }, 0.16);
  ctrs.forEach((b, i) => {
    const o = { v: 0 }, n = +b.dataset.n, d = +b.dataset.d || 0, s = b.dataset.s;
    tl.to(o, { v: n, duration: 0.12, ease: 'power2.out', onUpdate: () => { b.textContent = fmt(o.v, d, s); } }, 0.16 + i * 0.03);
  });
  // 3. door opens
  tl.to(hint, { opacity: 0, duration: 0.03 }, 0.36)
    .to(content, { opacity: 0, duration: 0.04 }, 0.37)
    .to(L, { rotateY: 108, '--dark': 0.75, ease: 'power2.in', duration: 0.13 }, 0.38)
    .to(Rr, { rotateY: -108, '--dark': 0.75, ease: 'power2.in', duration: 0.13 }, 0.38)
    .to([L, Rr], { opacity: 0, duration: 0.005 }, 0.505)
    .to([...$$('.ctr'), svg], { opacity: 0, duration: 0.06 }, 0.44)
    // 4. walk through: doorway grows to full screen revealing About
    .to(door, { width: vw, height: vh, borderTopLeftRadius: 0, borderTopRightRadius: 0, ease: 'power2.in', duration: 0.14 }, 0.5)
    .to(room, { scale: 1, duration: 0.14, ease: 'power2.out' }, 0.5)
    .to(word, { scale: 1.8, opacity: 0, duration: 0.12 }, 0.5)
    .to(aboutParts, { opacity: 1, y: 0, stagger: 0.012, duration: 0.07, ease: 'power2.out' }, 0.56)
    // 5. exit: narrows back into the arch, leaves swing closed, door fades into the dark
    .to(aboutParts, { opacity: 0, y: -20, stagger: 0.006, duration: 0.05, ease: 'power1.in' }, 0.73)
    .to(door, { width: archW, height: archH, borderTopLeftRadius: r, borderTopRightRadius: r, ease: E, duration: 0.09 }, 0.74)
    .to(room, { scale: 0.82, duration: 0.09 }, 0.74)
    .to(word, { scale: 1, opacity: 1, duration: 0.08 }, 0.76)
    .to([L, Rr], { opacity: 1, duration: 0.005 }, 0.805)
    .to(L, { rotateY: 0, '--dark': 0, ease: 'power2.out', duration: 0.07 }, 0.81)
    .to(Rr, { rotateY: 0, '--dark': 0, ease: 'power2.out', duration: 0.07 }, 0.81)
    .to(door, { opacity: 0, duration: 0.1 }, 0.9)
    .to([word, grid], { opacity: 0, duration: 0.08 }, 0.9)
    .to({}, { duration: 0.0001 }, 1);
  tl.fromTo(door, { opacity: 1 }, { opacity: 1, duration: 0.0001 }, 0);
}
