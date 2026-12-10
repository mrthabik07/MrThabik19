export const state = {
  osReduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
  reduced: matchMedia('(prefers-reduced-motion: reduce)').matches && !/[?&]motion=on/.test(location.search) && !(() => { try { return localStorage.getItem('motion') === 'on'; } catch { return false; } })(),
  mobile: () => innerWidth <= 800,
  lenis: null,
  heroActive: true,
  chapters: {},
};
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// scroll position (page Y) inside a pinned chapter at progress p (0..1 of its pinned run)
export function chapterY(id, p = 0) {
  const el = document.getElementById(id);
  const vh = innerHeight;
  const P = parseFloat(el.dataset.p) * vh / 100;
  return el.offsetTop + P * p;
}
export function scrollToY(y, immediate = false) {
  if (state.lenis) state.lenis.scrollTo(y, { duration: immediate ? 0 : 1.6, easing: (t) => 1 - Math.pow(1 - t, 4), immediate });
  else scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
}
