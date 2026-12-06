// Offline stand-in for GSAP used ONLY by the recording harness: Web Animations driven by a virtual clock,
// so the back-out scale-in pop is captured frame-accurately.
const g: any = {
  registerPlugin() {},
  killTweensOf(el: HTMLElement) { el.getAnimations().forEach((a) => a.cancel()); },
  set(el: HTMLElement, v: any) { el.getAnimations().forEach((a) => a.cancel()); apply(el, v); },
  to(el: HTMLElement, v: any) { run(el, null, v); },
  fromTo(el: HTMLElement, f: any, v: any) { run(el, f, v); },
  ticker: { add() {}, remove() {}, lagSmoothing() {} },
};
const kf = (v: any) => ({ opacity: String(v.autoAlpha ?? 1), transform: `translateX(${v.x ?? 0}px) scale(${v.scale ?? 1})` });
function apply(el: HTMLElement, v: any) {
  if (v.autoAlpha !== undefined) { el.style.opacity = String(v.autoAlpha); el.style.visibility = v.autoAlpha ? "visible" : "hidden"; }
  if (v.scale !== undefined) el.style.transform = `scale(${v.scale})`;
}
function run(el: HTMLElement, from: any, to: any) {
  el.getAnimations().forEach((a) => a.cancel());
  el.style.visibility = "visible";
  const a = el.animate([from ? kf(from) : { opacity: getComputedStyle(el).opacity, transform: el.style.transform || "none" }, kf(to)], {
    duration: (to.duration ?? 0.3) * 1000,
    easing: from ? "cubic-bezier(0.34,1.75,0.64,1)" : "ease-in",
    fill: "forwards",
  });
  a.pause();
  (a as any).__start = (window as any).__vt ?? 0;
  a.currentTime = 0;
}
export default g;
