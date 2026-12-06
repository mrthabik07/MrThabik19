import { createRoot } from "react-dom/client";
import { useEffect, useRef } from "react";
import { FilmBus } from "@/lib/bus";
import { coverLayout, VH, VW } from "@/lib/cover";
import { focalFor } from "@/lib/focal";
import { FilmContext } from "@/components/FilmContext";
import { Overlays } from "@/components/Overlays";
import { segments, CLIPS, pad4 } from "@/lib/timeline";

const q = new URLSearchParams(location.search);
const clip = (q.get("clip") ?? "shotC") as (typeof CLIPS)[number];
const frame = +(q.get("frame") ?? 1);
const W = +(q.get("w") ?? 1920), H = +(q.get("h") ?? 1080);
const set = q.get("set") ?? "d";
const bus = new FilmBus();

function App() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dpr = 1;
    const c = canvas.current!; c.width = W * dpr; c.height = H * dpr;
    const L = coverLayout(W, H, focalFor(clip, frame, W < H, W, H));
    const img = new Image();
    img.onload = () => {
      c.getContext("2d")!.drawImage(img, L.ox * dpr, L.oy * dpr, VW * L.s * dpr, VH * L.s * dpr);
      const seg = segments[CLIPS.indexOf(clip)];
      bus.emit({ clip, frame, global: seg.globalStart + frame - 1, film: 0, outro: 0, layout: L, reduced: true });
      (window as any).__ready = true;
    };
    img.src = `/frames/${clip}/${set}/${pad4(frame)}.webp`;
  }, []);
  return (
    <FilmContext.Provider value={{ bus, scrollToEnd() {} }}>
      <canvas ref={canvas} className="film-canvas" style={{ width: W, height: H }} />
      <Overlays layerRef={layer} />
    </FilmContext.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
