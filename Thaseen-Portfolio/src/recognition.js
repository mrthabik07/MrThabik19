import gsap from 'gsap';
import { ACHIEVEMENTS, CERTS } from './data.js';
import { state, $, $$, clamp } from './state.js';

const fmt = (v, a) => (a.dec ? v.toFixed(a.dec) : Math.round(v).toString()) + (a.suffix || '');

export function initRecognition() {
  const wrap = $('.r-left'); const idx = $('#rIdx'), bar = $('.r-bar');
  ['#rNum', '#rCap', '#rSub'].forEach((s) => { const e = $(s); if (e) (e.closest('.r-num-wrap') || e).remove(); });
  const stack = document.createElement('div'); stack.className = 'r-stack';
  ACHIEVEMENTS.forEach((a, i) => {
    const d = document.createElement('div'); d.className = 'r-item';
    d.innerHTML = `<div class="r-num-wrap"><div class="r-num">${state.reduced ? fmt(a.n, a) : fmt(0, a)}</div></div><p class="r-cap">${a.cap}</p><p class="mono r-sub">${a.sub}</p>`;
    stack.appendChild(d);
  });
  wrap.insertBefore(stack, bar);
  const reg = $('#register'); reg.innerHTML = '';
  CERTS.forEach((c, i) => { const li = document.createElement('li'); li.innerHTML = `<span class="n">${String(i + 1).padStart(2, '0')}</span><div><b>${c[0]}</b><small>${c[1]}</small></div><i></i>`; reg.appendChild(li); });
  $('#regCount').textContent = state.reduced ? `${CERTS.length} / ${CERTS.length}` : `0 / ${CERTS.length}`;
  if (state.reduced) { stack.classList.add('static'); idx.textContent = `${ACHIEVEMENTS.length} achievements`; }
}

export function buildRecognition() {
  if (state.reduced) return;
  const items = $$('.r-item'), nums = $$('.r-num'), li = $$('#register li'), bar = $('#rBar'), n = ACHIEVEMENTS.length;
  gsap.set(items, { opacity: 0 }); gsap.set(items[0], { opacity: 1 });
  const wraps = $$('.r-num-wrap');
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#recognition', start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true },
    onUpdate: function () {
      const k = clamp(Math.floor((this.progress() - 0.02) / 0.12), 0, n - 1); $('#rIdx').textContent = `${String(k + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')} · Achievements`;
      const shown = li.filter((x) => +gsap.getProperty(x, 'opacity') > 0.5).length;
      $('#regCount').textContent = `${shown} / ${CERTS.length}`;
      li.forEach((x, i) => x.classList.toggle('new', shown > 0 && i === shown - 1));
    } });
  ACHIEVEMENTS.forEach((a, k) => {
    const t = 0.02 + k * 0.12, o = { v: 0 };
    if (k) tl.fromTo(items[k], { opacity: 0 }, { opacity: 1, duration: 0.001 }, t);
    tl.fromTo(wraps[k].firstChild, { yPercent: 105 }, { yPercent: 0, duration: 0.04, ease: 'power3.out' }, t)
      .to(o, { v: a.n, duration: 0.07, ease: 'power2.out', onUpdate: () => { nums[k].textContent = fmt(o.v, a); } }, t)
      .fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.1 }, t + 0.01);
    if (k < n - 1) tl.to(wraps[k].firstChild, { yPercent: -105, duration: 0.025, ease: 'power2.in' }, t + 0.095).to(items[k], { opacity: 0, duration: 0.001 }, t + 0.12);
  });
  li.forEach((row, i) => {
    const t = 0.04 + i * 0.1;
    tl.fromTo(row, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, t)
      .fromTo($('i', row), { scaleX: 0 }, { scaleX: 1, duration: 0.07, ease: 'power2.inOut' }, t + 0.01);
  });
  tl.to({}, { duration: 0.0001 }, 1);
}
