/** Imperative DOM helpers shared by the React components and the offline verification harness. */
import type { Layout } from "./cover";
import { quadToMatrix3d } from "./homography";
import { introAt } from "./intro";
import { SCREEN_BOX, screenAt, type ScreenClip } from "./screens";
import type { ClipName } from "./timeline";

export function applyLayer(el: HTMLElement, L: Layout) {
  el.style.transform = `translate(${L.ox}px,${L.oy}px) scale(${L.s})`;
}

export function applyIntro(el: HTMLElement, clip: ClipName, frame: number, L: Layout) {
  if (clip !== "shotC") { el.style.opacity = "0"; el.style.visibility = "hidden"; return; }
  const s = introAt(frame, L);
  el.style.visibility = s.opacity > 0.01 ? "visible" : "hidden";
  el.style.opacity = String(s.opacity);
  el.style.transform = `translate(${s.left}px,${s.top}px) scale(${s.scale})`;
}

/** Pin the text box to the screen: homography from the local box to the tracked quad of this exact frame. */
export function applyScreen(el: HTMLElement, screen: ScreenClip, clip: ClipName, frame: number, L: Layout) {
  const hide = () => { el.style.opacity = "0"; el.style.visibility = "hidden"; };
  if (clip !== screen) return hide();
  const st = screenAt(screen, frame);
  if (!st) return hide();
  // portrait crops: only show once the screen is inside the visible window
  if (st.cx < L.visLeft + 20 || st.cx > L.visRight - 20) return hide();
  const { w, h } = SCREEN_BOX[screen];
  el.style.transform = quadToMatrix3d(w, h, st.quad);
  el.style.opacity = String(st.opacity);
  el.style.visibility = st.opacity > 0.01 ? "visible" : "hidden";
}

export const POP_W = 560;
export function popScale(L: Layout) { return L.portrait ? 0.7 : 1; }
export function popLeft(L: Layout) { return L.visRight - (L.portrait ? 16 / L.s : 56) - POP_W; }
export function popPitch(clip: ClipName, until: number) { return clip === "shotA" ? 126 : until <= 160 ? 90 : 112; }
export const POP_TOP = 64;
