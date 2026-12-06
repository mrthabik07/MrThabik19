import type { Layout } from "./cover";
import type { ClipName } from "./timeline";

export interface FilmState {
  clip: ClipName;
  /** 1-based frame inside the clip */
  frame: number;
  global: number;
  film: number;
  outro: number;
  layout: Layout;
  reduced: boolean;
}
type Listener = (s: FilmState) => void;

/** Tiny pub/sub: Film renders once per scroll tick and every overlay updates itself imperatively (no React re-render per frame). */
export class FilmBus {
  private ls = new Set<Listener>();
  last: FilmState | null = null;
  subscribe(fn: Listener) {
    this.ls.add(fn);
    if (this.last) fn(this.last);
    return () => { this.ls.delete(fn); };
  }
  emit(s: FilmState) { this.last = s; this.ls.forEach((f) => f(s)); }
}
