import { state, $, scrollToY } from './state.js';

export function initContact() {
  $('#yr').textContent = new Date().getFullYear();
  const clock = $('#clock');
  const tick = () => { clock.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour12: false }); };
  tick(); setInterval(tick, 1000);
  const toast = $('#toast'); let to;
  $('#mail').addEventListener('click', async (e) => {
    const mail = e.currentTarget.dataset.email;
    try { await navigator.clipboard.writeText(mail); }
    catch { const t = document.createElement('textarea'); t.value = mail; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch {} t.remove(); }
    toast.classList.add('show'); clearTimeout(to); to = setTimeout(() => toast.classList.remove('show'), 2000);
  });
  $('#toTop').addEventListener('click', (e) => { e.preventDefault(); scrollToY(0); });
}
