/** Source footage size. Every overlay coordinate lives in this 1920x1080 "video space". */
export const VW = 1920;
export const VH = 1080;

export interface Layout {
  W: number; H: number;
  /** css px per video px (cover scale) */
  s: number;
  /** top-left of the video inside the stage, css px */
  ox: number; oy: number;
  focal: number;
  portrait: boolean;
  /** the part of video space that is actually visible, in video px */
  visLeft: number; visRight: number; visTop: number; visBottom: number;
}

/** "object-fit: cover" for the film. `focal` (0..1) decides which part of the width survives when cropped (portrait phones). */
export function coverLayout(W: number, H: number, focal = 0.5): Layout {
  const s = Math.max(W / VW, H / VH);
  const dw = VW * s, dh = VH * s;
  const ox = -(dw - W) * focal;
  const oy = -(dh - H) * 0.5;
  return {
    W, H, s, ox, oy, focal, portrait: W < H,
    visLeft: -ox / s, visRight: (W - ox) / s, visTop: -oy / s, visBottom: (H - oy) / s,
  };
}
