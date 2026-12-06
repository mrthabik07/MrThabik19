import data from "@/data/screens.json";
import { VW, VH } from "./cover";
import type { Quad } from "./homography";
import { segmentOf, type ClipName } from "./timeline";

export type ScreenClip = "clip1" | "clip2" | "clip3" | "clip4" | "clip5";
export const SCREEN_CLIPS: ScreenClip[] = ["clip1", "clip2", "clip3", "clip4", "clip5"];

/** Local (unwarped) size of each screen's text box. Aspect ratios were measured from the tracked quads. */
export const SCREEN_BOX: Record<ScreenClip, { w: number; h: number }> = {
  clip1: { w: 1000, h: 476 }, // hotel facade screen   ~2.10:1
  clip2: { w: 1000, h: 303 }, // neon sign panel       ~3.3:1
  clip3: { w: 1000, h: 469 }, // highway billboard     ~2.13:1
  clip4: { w: 1000, h: 483 }, // drive-in screen       ~2.07:1
  clip5: { w: 1000, h: 366 }, // blimp screen          ~2.73:1
};

type Keys = number[][]; // [frame, x0,y0, x1,y1, x2,y2, x3,y3]  (TL,TR,BR,BL, normalised)
interface ScreenData { start: number; end: number; keys: Keys }
const screens = data as unknown as Record<ScreenClip, ScreenData>;

export const isScreenClip = (c: ClipName): c is ScreenClip => c in screens;
export const screenRange = (c: ScreenClip) => ({ start: screens[c].start, end: screens[c].end });

export interface ScreenState {
  /** corners in video px (TL,TR,BR,BL) */
  quad: Quad;
  /** 0..1 ramp so text eases in/out as the screen enters / leaves the usable range */
  opacity: number;
  /** centre of the quad in video px */
  cx: number; cy: number;
}

/** Linear interpolation between the corner keyframes — gives corners for every frame. */
export function screenAt(clip: ScreenClip, frame: number): ScreenState | null {
  const { start, end, keys } = screens[clip];
  if (frame < start || frame > end) return null;
  let i = 0;
  while (i < keys.length - 2 && keys[i + 1][0] <= frame) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const t = b[0] === a[0] ? 0 : (frame - a[0]) / (b[0] - a[0]);
  const q: number[] = [];
  for (let k = 1; k <= 8; k++) q.push((a[k] + (b[k] - a[k]) * t) * (k % 2 === 1 ? VW : VH));
  const ramp = 8;
  // no fade-out when the screen stays until the clip's very last frame (clip5 holds into the outro)
  const holds = end >= segmentOf(clip).frames;
  const opacity = Math.max(0, Math.min(1, (frame - start + 1) / ramp, holds ? 1 : (end - frame + 1) / ramp));
  return {
    quad: q as unknown as Quad,
    opacity,
    cx: (q[0] + q[2] + q[4] + q[6]) / 4,
    cy: (q[1] + q[3] + q[5] + q[7]) / 4,
  };
}
