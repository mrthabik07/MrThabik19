import manifest from "@/data/manifest.json";

/** Film order — the highlight shots first, then the story clips. */
export const CLIPS = ["shotC", "shotA", "shotB", "clip1", "clip2", "clip3", "clip4", "clip5"] as const;
export type ClipName = (typeof CLIPS)[number];

/** Scroll distance (px) spent per second of footage. Slower where there is text to read / shots to land. */
const PX_PER_SEC: Record<ClipName, number> = {
  shotC: 260, shotA: 340, shotB: 360, clip1: 270, clip2: 270, clip3: 300, clip4: 300, clip5: 270,
};

/** Extra scroll after the last frame, used to reveal the contact dock while the final frame holds. */
export const OUTRO_PX = 900;

export interface Segment {
  name: ClipName;
  index: number;
  frames: number;
  fps: number;
  duration: number;
  pxStart: number;
  pxLen: number;
  /** index of this clip's first frame inside the global frame list */
  globalStart: number;
}

const byName = new Map(manifest.clips.map((c) => [c.name, c]));

export const segments: Segment[] = (() => {
  let px = 0;
  let g = 0;
  return CLIPS.map((name, index) => {
    const c = byName.get(name);
    if (!c) throw new Error(`manifest.json has no entry for ${name} — run "npm run extract"`);
    const duration = c.frames / c.fps;
    const seg: Segment = { name, index, frames: c.frames, fps: c.fps, duration, pxStart: px, pxLen: duration * PX_PER_SEC[name], globalStart: g };
    px += seg.pxLen;
    g += c.frames;
    return seg;
  });
})();

export const FILM_PX = segments[segments.length - 1].pxStart + segments[segments.length - 1].pxLen;
export const TOTAL_PX = FILM_PX + OUTRO_PX;
export const TOTAL_FRAMES = segments.reduce((n, s) => n + s.frames, 0);
export const segmentOf = (name: ClipName): Segment => segments[CLIPS.indexOf(name)];

export interface Location {
  seg: Segment;
  /** 1-based frame number inside the clip (matches the 0001.webp file names) */
  frame: number;
  /** 0-based index in the global frame list */
  global: number;
  /** 0..1 over the film only */
  film: number;
  /** 0..1 over the outro only */
  outro: number;
}

export function locate(px: number): Location {
  const p = Math.min(Math.max(px, 0), TOTAL_PX);
  const filmPx = Math.min(p, FILM_PX);
  let seg = segments[segments.length - 1];
  for (const s of segments) {
    if (filmPx < s.pxStart + s.pxLen) { seg = s; break; }
  }
  const local = Math.min(Math.max((filmPx - seg.pxStart) / seg.pxLen, 0), 1);
  const frame = Math.min(seg.frames, Math.floor(local * seg.frames) + 1);
  return { seg, frame, global: seg.globalStart + frame - 1, film: filmPx / FILM_PX, outro: Math.max(0, (p - FILM_PX) / OUTRO_PX) };
}

/** pad a frame number the way extract-frames.mjs names the files */
export const pad4 = (n: number) => String(n).padStart(4, "0");
