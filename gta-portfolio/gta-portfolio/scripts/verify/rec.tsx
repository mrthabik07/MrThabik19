import { createRoot } from "react-dom/client";
import { useEffect, useRef } from "react";
import { FilmBus } from "@/lib/bus";
import { coverLayout, VH, VW } from "@/lib/cover";
import { focalFor } from "@/lib/focal";
import { FilmContext } from "@/components/FilmContext";
import { Overlays } from "@/components/Overlays";
import { locate, pad4, TOTAL_PX } from "@/lib/timeline";
import { missions } from "@/data/content";
import { profile } from "@/data/profile";

const q = new URLSearchParams(location.search);
const W = +(q.get("w") ?? 720), H = +(q.get("h") ?? 1280), set = W < 900 ? "m" : "d";
const bus = new FilmBus();
const cache = new Map<string, HTMLImageElement>();
const load = (src: string) => new Promise<HTMLImageElement>((res) => {
  const c = cache.get(src); if (c) return res(c);
  const i = new Image(); i.onload = () => { cache.set(src, i); if (cache.size > 40) cache.delete(cache.keys().next().value!); res(i); }; i.src = src;
});

function App() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const c = canvas.current!; c.width = W; c.height = H;
    const ctx = c.getContext("2d")!;
    (window as any).__render = async (px: number, vt: number) => {
      (window as any).__vt = vt;
      const loc = locate(px);
      const L = coverLayout(W, H, focalFor(loc.seg.name, loc.frame, W < H, W, H));
      const img = await load(`/frames/${loc.seg.name}/${set}/${pad4(loc.frame)}.webp`);
      ctx.drawImage(img, L.ox, L.oy, VW * L.s, VH * L.s);
      bus.emit({ clip: loc.seg.name, frame: loc.frame, global: loc.global, film: loc.film, outro: loc.outro, layout: L, reduced: false });
      document.getAnimations().forEach((a: any) => { if (a.__start !== undefined) { a.pause(); a.currentTime = Math.max(0, vt - a.__start); } });
      label.current!.textContent = missions[loc.seg.name];
      bar.current!.style.transform = `scaleY(${loc.film})`;
      end.current!.style.opacity = loc.outro > 0.18 ? "1" : "0";
      return true;
    };
    (window as any).__total = TOTAL_PX;
    (window as any).__ready = true;
  }, []);
  return (
    <FilmContext.Provider value={{ bus, scrollToEnd() {} }}>
      <canvas ref={canvas} className="film-canvas" style={{ width: W, height: H }} />
      <Overlays layerRef={layer} />
      <div ref={label} className="rec-hud" />
      <div className="rec-bar"><div ref={bar} /></div>
      <div ref={end} className="rec-end"><b>MISSION COMPLETE</b><span>{profile.name} · {profile.site.replace("https://", "")}</span></div>
    </FilmContext.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
