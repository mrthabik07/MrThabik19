import { createRoot } from "react-dom/client";
import { useEffect, useMemo, useRef, useState } from "react";
import { FilmBus } from "@/lib/bus";
import { coverLayout, VH, VW } from "@/lib/cover";
import { focalFor } from "@/lib/focal";
import { FilmContext } from "@/components/FilmContext";
import { Overlays } from "@/components/Overlays";
import { locate, TOTAL_PX, CLIPS } from "@/lib/timeline";
import { missions } from "@/data/content";
import { profile } from "@/data/profile";
type Man = Record<string, { packs: number; frames: [number, number, number][] }>;
function App() {
  const cv = useRef<HTMLCanvasElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [mission, setMission] = useState(missions.shotC);
  const [pct, setPct] = useState(0);
  const [end, setEnd] = useState(false);
  const bus = useMemo(() => new FilmBus(), []);
  useEffect(() => {
    let man: Man | null = null;
    const packs: Record<string, Blob> = {};
    const blobs: Record<string, Blob[]> = {};
    const bmps = new Map<string, ImageBitmap>();
    const pending = new Set<string>();
    let total = 0, done = 0, cur = { clip: "shotC", i: 0 }, dir = 1;
    const key = (c: string, i: number) => c + ":" + i;
    const decode = (c: string, i: number) => {
      const k = key(c, i);
      if (bmps.has(k) || pending.has(k) || !blobs[c]?.[i]) return;
      pending.add(k);
      createImageBitmap(blobs[c][i]).then((b) => { bmps.set(k, b); pending.delete(k); if (cur.clip === c && Math.abs(cur.i - i) < 2) render(); }).catch(() => pending.delete(k));
    };
    const window_ = () => {
      const n = man![cur.clip].frames.length, ahead = dir > 0 ? 26 : 10, behind = dir > 0 ? 10 : 26;
      for (let d = 0; d <= Math.max(ahead, behind); d++) { if (d <= ahead) decode(cur.clip, Math.min(n - 1, cur.i + d)); if (d <= behind) decode(cur.clip, Math.max(0, cur.i - d)); }
      for (const k of bmps.keys()) { const [c, ix] = k.split(":"); if (c !== cur.clip || Math.abs(+ix - cur.i) > 60) { bmps.get(k)!.close(); bmps.delete(k); } }
    };
    (async () => {
      man = await (await fetch("packs/manifest.json")).json();
      for (const c of CLIPS) { blobs[c] = new Array(man![c].frames.length); total += man![c].packs; }
      for (const c of CLIPS) for (let p = 0; p < man![c].packs; p++) {
        const blob = await (await fetch(`packs/${c}_${p}.webp`)).blob();
        man![c].frames.forEach((f, i) => { if (f[0] === p) blobs[c][i] = blob.slice(f[1], f[1] + f[2], "image/webp"); });
        done++; setPct(Math.round(done / total * 100)); window_(); render();
      }
    })();
    const c = cv.current!, ctx = c.getContext("2d", { alpha: false })!;
    let W = 0, H = 0, dpr = 1, last = "";
    const measure = () => { W = document.documentElement.clientWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2); c.width = W * dpr; c.height = H * dpr; render(); };
    function render() {
      if (!W) return;
      const loc = locate(scrollY);
      const L = coverLayout(W, H, focalFor(loc.seg.name, loc.frame, W < H, W, H));
      if (man) {
        const n = man[loc.seg.name].frames.length, i = Math.min(n - 1, loc.frame - 1);
        if (i !== cur.i || loc.seg.name !== cur.clip) { dir = loc.seg.name === cur.clip && i < cur.i ? -1 : 1; cur = { clip: loc.seg.name, i }; window_(); }
        for (let d = 0; d < 40; d++) { const bm = bmps.get(key(cur.clip, i - d)) ?? bmps.get(key(cur.clip, i + d)); if (bm) { ctx.drawImage(bm, L.ox * dpr, L.oy * dpr, VW * L.s * dpr, VH * L.s * dpr); break; } }
      }
      const m = missions[loc.seg.name]; if (m !== last) { last = m; setMission(m); }
      if (bar.current) bar.current.style.transform = `scaleY(${loc.film})`;
      setEnd(loc.outro > 0.18);
      bus.emit({ clip: loc.seg.name, frame: loc.frame, global: loc.global, film: loc.film, outro: loc.outro, layout: L, reduced: false });
    }
    measure();
    addEventListener("scroll", render, { passive: true }); addEventListener("resize", measure);
    const ro = new ResizeObserver(measure); ro.observe(document.documentElement);
    return () => { removeEventListener("scroll", render); removeEventListener("resize", measure); ro.disconnect(); };
  }, [bus]);
  return (
    <FilmContext.Provider value={{ bus, scrollToEnd() { scrollTo({ top: TOTAL_PX, behavior: "smooth" }); } }}>
      <div style={{ height: `calc(${TOTAL_PX}px + 100svh)` }} aria-hidden />
      <canvas ref={cv} className="film-canvas" />
      <Overlays layerRef={layer} />
      <div style={{ position: "fixed", left: 20, top: 12, zIndex: 40, fontFamily: "Anton,Impact,sans-serif", fontSize: 30, letterSpacing: ".04em", textTransform: "uppercase", background: "linear-gradient(90deg,#FF7A1A,#FF2E88)", WebkitBackgroundClip: "text", color: "transparent", filter: "drop-shadow(0 2px 8px rgba(0,0,0,.7))" }}>Mr Thabik</div>
      <div style={{ position: "fixed", left: 22, top: 56, zIndex: 40, font: "700 12px Inter,system-ui", letterSpacing: ".2em", color: "#fff", textTransform: "uppercase", textShadow: "0 1px 8px #000" }}>{mission}</div>
      <div style={{ position: "fixed", left: 0, top: 0, bottom: 0, width: 3, zIndex: 40, background: "rgba(255,255,255,.15)" }}><div ref={bar} style={{ height: "100%", background: "#FF7A1A", transformOrigin: "top", transform: "scaleY(0)" }} /></div>
      <div style={{ position: "fixed", right: 20, bottom: 28, zIndex: 50, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12, opacity: end ? 1 : 0, transform: end ? "none" : "translateY(24px)", transition: "all .5s", pointerEvents: end ? "auto" : "none" }}>
        <div style={{ font: "800 11px Inter,system-ui", letterSpacing: ".35em", textTransform: "uppercase", color: "#fff", textShadow: "0 0 12px rgba(255,46,136,.9),0 1px 6px #000" }}>Mission complete · <span style={{ color: "#FF7A1A" }}>Let's talk</span></div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: 8 }}>
          {[["Email", "mailto:" + profile.contact.email], ["LinkedIn", profile.contact.linkedin], ["GitHub", profile.contact.github], ["Resume ↓", "Thaseen-Shabik-Resume.pdf"]].map(([t, h]) => (
            <a key={t} href={h} target={t === "Email" ? undefined : "_blank"} rel="noopener noreferrer" style={{ border: "1px solid rgba(255,46,136,.7)", background: "rgba(0,0,0,.6)", color: "#fff", padding: "12px 16px", font: "800 12px Inter,system-ui", letterSpacing: ".18em", textTransform: "uppercase", textDecoration: "none", boxShadow: "0 0 16px rgba(255,46,136,.35)" }}>{t}</a>
          ))}
        </div>
      </div>
      {pct < 100 && <div style={{ position: "fixed", right: 16, bottom: 14, zIndex: 40, font: "600 11px Inter,system-ui", color: "#fff", opacity: .7 }}>LOADING {pct}%</div>}
      <div style={{ position: "fixed", left: "50%", bottom: 14, transform: "translateX(-50%)", zIndex: 40, font: "600 11px Inter,system-ui", color: "#fff", opacity: .75, letterSpacing: ".25em" }}>SCROLL ↓</div>
    </FilmContext.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
