import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { state, $, $$, chapterY, scrollToY } from './state.js';
import { initHero } from './hero.js';
import { buildWhy } from './why.js';
import { initWork, buildWork } from './work.js';
import { initCore, buildCore } from './core.js';
import { initSkills, buildSkills } from './skills.js';
import { initJourney, buildJourney } from './journey.js';
import { initRecognition, buildRecognition } from './recognition.js';
import { initContact } from './contact.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
document.body.classList.toggle('reduced', state.reduced);
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

if (!state.reduced) {
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  state.lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

const IDS = ['hero', 'why', 'work', 'projects', 'skills', 'journey', 'recognition', 'contact'];
const JUMPS = { hero: () => 0, about: () => chapterY('why', 0.67), work: () => chapterY('work', 0.01), projects: () => chapterY('projects', 0.03), skills: () => chapterY('skills', 0.2), journey: () => chapterY('journey', 0.02), contact: () => document.getElementById('contact').offsetTop };
const jumpTo = (k) => {
  if (state.reduced) { const id = { about: 'about', work: 'work', projects: 'projects', skills: 'skills', journey: 'journey', contact: 'contact', hero: 'hero' }[k]; document.getElementById(id)?.scrollIntoView(); return; }
  scrollToY(JUMPS[k]());
};

function setVh() { document.documentElement.style.setProperty('--vh', innerHeight / 100 + 'px'); }

function buildTransitions() {
  IDS.forEach((id, i) => {
    if (!i) return;
    const cur = document.getElementById(id), prev = document.getElementById(IDS[i - 1]);
    const st = { trigger: cur, start: () => `top bottom+=${innerHeight * 0.26}`, end: 'top top', scrub: true };
    gsap.to($('.stick', prev), { scale: 0.92, ease: 'none', scrollTrigger: st });
    gsap.to($('.shade', prev), { opacity: 0.7, ease: 'none', scrollTrigger: { ...st } });
  });
}

function buildTheme() {
  const bar = $('#bar');
  const top = (id) => document.getElementById(id).offsetTop, vh = () => innerHeight;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: () => {
    const y = scrollY, why = top('why'), P = parseFloat($('#why').dataset.p) * vh() / 100, half = vh() * 0.5;
    const light = (y > why + P * 0.6 && y < why + P * 0.78) || (y > top('skills') - half && y < top('recognition') - half);
    bar.classList.toggle('light', light);
    state.heroActive = y < vh() * 1.6;
  } });
}

let ctx = null, lastW = 0;
function build() {
  setVh();
  IDS.forEach((id) => { const el = document.getElementById(id); el.style.setProperty('--P', el.dataset.p); });
  ctx = gsap.context(() => {
    if (!state.reduced) { buildWhy(); buildWork(); buildCore(); buildSkills(); buildJourney(); buildRecognition(); buildTransitions(); buildTheme(); }
    else { buildWhy(); buildJourney(); buildRecognition(); }
  });
  lastW = innerWidth;
  ScrollTrigger.refresh();
}

function intro() {
  const lines = $$('.hero-title .line');
  if (state.reduced) { $('#curtain').classList.add('gone'); return; }
  gsap.set(lines, { yPercent: 115 }); gsap.set(['.hero-hi', '.pill', '.hero-quote'], { opacity: 0, y: 26 });
  $('#curtain').classList.add('gone');
  gsap.timeline({ delay: 0.25 })
    .to('.hero-hi', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    .to(lines, { yPercent: 0, duration: 1.1, stagger: 0.12, ease: 'power4.out' }, 0.1)
    .to('.pill', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 0.7)
    .to('.hero-quote', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 0.85);
}

// menu
$$('[data-jump]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); closeDrawer(); jumpTo(a.dataset.jump); }));
const btn = $('#menuBtn'), drawer = $('#drawer');
function closeDrawer() { drawer.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); $('#bar').classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }
btn.addEventListener('click', () => { const o = !drawer.classList.contains('open'); drawer.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); $('#bar').classList.toggle('open', o); drawer.setAttribute('aria-hidden', !o); });

async function start() {
  setVh();
  initWork(); initCore(); initJourney(); initRecognition(); initContact();
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);
  const hero = initHero();
  if (!state.reduced) gsap.ticker.add((t) => hero.render(performance.now()));
  initSkills();
  build();
  scrollTo(0, 0);
  intro();
  let tm;
  addEventListener('resize', () => { clearTimeout(tm); tm = setTimeout(() => { if (Math.abs(innerWidth - lastW) < 2 && innerWidth <= 800) return; const y = scrollY / (document.documentElement.scrollHeight || 1); ctx.revert(); build(); }, 250); });
}
if (state.reduced) {
  const b = document.createElement('button'); b.className = 'motion-btn'; b.type = 'button';
  b.textContent = 'Animations are off (your device setting). Turn on';
  b.addEventListener('click', () => { try { localStorage.setItem('motion', 'on'); } catch {} location.reload(); });
  document.body.appendChild(b);
} else if (state.osReduced) {
  const b = document.createElement('button'); b.className = 'motion-btn small'; b.type = 'button'; b.textContent = 'Turn animations off';
  b.addEventListener('click', () => { try { localStorage.removeItem('motion'); } catch {} location.href = location.pathname; });
  document.body.appendChild(b);
}
start();
