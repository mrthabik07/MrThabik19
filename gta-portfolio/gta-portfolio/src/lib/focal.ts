import { VW } from "./cover";
import { isScreenClip, screenAt, screenRange } from "./screens";
import type { ClipName } from "./timeline";

/**
 * Portrait phones only show ~30% of the 16:9 frame, so the crop follows the action.
 * Desktop / landscape always uses 0.5 (full frame). Values are the horizontal focal point (0..1).
 */
const BASE: Record<ClipName, [number, number][]> = {
  shotC: [[1, 0.5], [84, 0.5], [150, 0.17], [190, 0.17]],
  shotA: [[1, 0.2], [60, 0.45], [100, 0.62], [250, 0.62], [330, 0.55], [539, 0.55]],
  shotB: [[1, 0.42], [60, 0.45], [150, 0.5], [184, 0.58], [240, 0.58]],
  clip1: [[1, 0.5], [60, 0.5], [120, 0.7]],
  clip2: [[1, 0.5]],
  clip3: [[1, 0.5]],
  clip4: [[1, 0.5]],
  clip5: [[1, 0.5]],
};

const lerpKeys = (k: [number, number][], f: number) => {
  if (f <= k[0][0]) return k[0][1];
  for (let i = 0; i < k.length - 1; i++) {
    if (f <= k[i + 1][0]) { const t = (f - k[i][0]) / (k[i + 1][0] - k[i][0]); return k[i][1] + (k[i + 1][1] - k[i][1]) * t; }
  }
  return k[k.length - 1][1];
};
const smooth = (t: number) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };

export function focalFor(clip: ClipName, frame: number, portrait: boolean, W: number, H: number): number {
  if (!portrait) return 0.5;
  let focal = lerpKeys(BASE[clip], frame);
  if (isScreenClip(clip)) {
    // glide the crop onto the screen that carries the text
    const { start, end } = screenRange(clip);
    const st = screenAt(clip, Math.min(Math.max(frame, start), end));
    if (st) {
      const s = H / 1080;
      const win = W / s; // visible width in video px
      const target = Math.min(1, Math.max(0, (st.cx - win / 2) / (VW - win)));
      const w = smooth((frame - (start - 30)) / 30);
      focal = focal + (target - focal) * w;
    }
  }
  return Math.min(1, Math.max(0, focal));
}
