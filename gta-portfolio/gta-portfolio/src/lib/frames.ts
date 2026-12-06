import { CLIPS, pad4, segments, TOTAL_FRAMES, type ClipName } from "./timeline";

export type FrameSet = "d" | "m"; // desktop 1920px | mobile 960px

const BASE = (process.env.NEXT_PUBLIC_FRAMES_BASE_URL ?? "").replace(/\/$/, "");
export const frameUrl = (set: FrameSet, clip: ClipName, frame: number) => `${BASE}/frames/${clip}/${set}/${pad4(frame)}.webp`;

/** [clip index, frame] for a global frame index */
export function fromGlobal(g: number): { clip: ClipName; frame: number } {
  for (let i = segments.length - 1; i >= 0; i--) {
    if (g >= segments[i].globalStart) return { clip: CLIPS[i], frame: g - segments[i].globalStart + 1 };
  }
  return { clip: CLIPS[0], frame: 1 };
}

/**
 * Progressive frame store.
 *  - Network: every frame is fetched once (film order, but anything near the playhead jumps the queue) and the
 *    encoded bytes are kept as a Blob.
 *  - Memory: only a sliding window around the playhead is decoded to ImageBitmap (decoding all 2.5k frames would
 *    need ~20 GB). Decoding is async (createImageBitmap) so scrolling never blocks the main thread.
 */
export class FrameStore {
  readonly set: FrameSet;
  private blobs = new Map<number, Blob>();
  private bitmaps = new Map<number, ImageBitmap>();
  private decoding = new Set<number>();
  private failed = new Set<number>();
  private inflight = 0;
  private cursor = 0;          // next film-order frame to fetch
  private focus = 0;           // playhead (global index)
  private dead = false;
  private gate: number;
  private gateLoaded = 0;
  private fetchCount = 0;
  onProgress?: (gate: number, total: number) => void;
  onGate?: () => void;
  onBitmap?: (global: number) => void;
  private gated = false;
  readonly ahead: number;
  readonly behind: number;
  private readonly concurrency: number;

  constructor(set: FrameSet) {
    this.set = set;
    this.ahead = set === "d" ? 22 : 40;
    this.behind = set === "d" ? 8 : 14;
    this.concurrency = set === "d" ? 6 : 8;
    // gate = the whole drone dive + the first part of the car shots, enough to start scrolling smoothly
    this.gate = segments[0].frames + Math.min(120, segments[1].frames);
  }

  get gateCount() { return this.gate; }
  get loadedCount() { return this.blobs.size; }
  get totalProgress() { return this.blobs.size / TOTAL_FRAMES; }
  has(g: number) { return this.blobs.has(g); }
  bitmap(g: number) { return this.bitmaps.get(g); }

  start() { for (let i = 0; i < this.concurrency; i++) this.pump(); }
  destroy() { this.dead = true; this.bitmaps.forEach((b) => b.close()); this.bitmaps.clear(); this.blobs.clear(); }

  private nextToFetch(): number {
    // 1) anything missing right in front of the playhead
    for (let g = this.focus; g < Math.min(TOTAL_FRAMES, this.focus + 90); g++) {
      if (!this.blobs.has(g) && !this.pending.has(g) && !this.failed.has(g)) return g;
    }
    // 2) film order
    while (this.cursor < TOTAL_FRAMES && (this.blobs.has(this.cursor) || this.pending.has(this.cursor) || this.failed.has(this.cursor))) this.cursor++;
    return this.cursor < TOTAL_FRAMES ? this.cursor : -1;
  }
  private pending = new Set<number>();

  private async pump() {
    if (this.dead) return;
    const g = this.nextToFetch();
    if (g < 0) return;
    this.pending.add(g);
    const { clip, frame } = fromGlobal(g);
    try {
      let res = await fetch(frameUrl(this.set, clip, frame));
      if (!res.ok) res = await fetch(frameUrl(this.set, clip, frame)); // one retry
      if (!res.ok) throw new Error(String(res.status));
      this.blobs.set(g, await res.blob());
      if (g < this.gate) this.gateLoaded++;
    } catch {
      this.failed.add(g);
    }
    this.pending.delete(g);
    this.fetchCount++;
    this.onProgress?.(Math.min(this.gateLoaded, this.gate), this.gate);
    if (!this.gated && this.gateLoaded >= this.gate) { this.gated = true; this.onGate?.(); }
    if (this.blobs.has(g) && Math.abs(g - this.focus) <= this.ahead) void this.decode(g);
    void this.pump();
  }

  /** Called on every render: keep the decoded window centred on the playhead. */
  focusOn(g: number, dir: number) {
    this.focus = g;
    const lo = g - (dir >= 0 ? this.behind : this.ahead);
    const hi = g + (dir >= 0 ? this.ahead : this.behind);
    for (const [k, b] of this.bitmaps) if (k < lo - 6 || k > hi + 6) { b.close(); this.bitmaps.delete(k); }
    // nearest first
    for (let d = 0; d <= this.ahead; d++) {
      for (const k of d === 0 ? [g] : [g + d * (dir >= 0 ? 1 : -1), g - d * (dir >= 0 ? 1 : -1)]) {
        if (k >= lo && k <= hi && k >= 0 && k < TOTAL_FRAMES) void this.decode(k);
      }
    }
  }

  private async decode(g: number) {
    if (this.dead || this.bitmaps.has(g) || this.decoding.has(g)) return;
    const blob = this.blobs.get(g);
    if (!blob || this.decoding.size >= 6) return;
    this.decoding.add(g);
    try {
      const bmp = await createImageBitmap(blob);
      if (this.dead || Math.abs(g - this.focus) > this.ahead + 12) { bmp.close(); }
      else { this.bitmaps.set(g, bmp); this.onBitmap?.(g); }
    } catch { /* corrupt frame — ignore, the previous frame stays on screen */ }
    this.decoding.delete(g);
  }

  /** closest decoded frame to g (so a fast flick never shows a hole) */
  nearest(g: number): ImageBitmap | undefined {
    const exact = this.bitmaps.get(g);
    if (exact) return exact;
    for (let d = 1; d <= 12; d++) {
      const b = this.bitmaps.get(g - d) ?? this.bitmaps.get(g + d);
      if (b) return b;
    }
    return undefined;
  }
}
