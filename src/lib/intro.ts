import type { Layout } from "./cover";

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** width of the name block in video px at scale 1 (see .fx-intro in film.css) */
export const INTRO_W = 520;

export interface IntroState { left: number; top: number; scale: number; opacity: number }

/**
 * Name + role over the drone dive (shotC, 190 frames).
 *  1-30   : big and centred over the city / sky
 *  30-84  : slides to the left column while the camera drops (the person is still small and in the middle)
 *  84-176 : parked in the left column — the left ~30% of the frame is car + roof, never the person
 *  176-190: exits left before the cut to shotA
 */
export function introAt(frame: number, L: Layout): IntroState {
  const k = L.portrait ? 0.62 : 1;
  const bw = INTRO_W * k;
  const centre = (L.visLeft + L.visRight) / 2 - bw / 2;
  const park = L.visLeft + (L.portrait ? 22 / L.s : 48);
  const move = easeInOut(clamp01((frame - 30) / 54));
  let left = centre + (park - centre) * move;
  let opacity = easeOut(clamp01(frame / 12));
  const scale = k * (0.9 + 0.1 * easeOut(clamp01(frame / 14)));
  const out = easeInOut(clamp01((frame - 176) / 14));
  left -= (bw + 80) * out;
  opacity *= 1 - out;
  const top = L.portrait ? 120 : 110;
  return { left, top, scale, opacity };
}
