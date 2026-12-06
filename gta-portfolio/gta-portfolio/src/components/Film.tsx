"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useMemo, useRef, useState } from "react";
import { FilmBus } from "@/lib/bus";
import { coverLayout, VH, VW } from "@/lib/cover";
import { focalFor } from "@/lib/focal";
import { FrameStore } from "@/lib/frames";
import { locate, TOTAL_PX } from "@/lib/timeline";
import { ContactDock } from "./ContactDock";
import { FilmContext } from "./FilmContext";
import { Hud } from "./Hud";
import { Loader } from "./Loader";
import { Overlays } from "./Overlays";

export default function Film() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const bus = useMemo(() => new FilmBus(), []);
  const [pct, setPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [stream, setStream] = useState(0);

  const api = useMemo(
    () => ({
      bus,
      scrollToEnd: () => {
        const y = TOTAL_PX;
        if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 2.2 });
        else window.scrollTo({ top: y });
      },
    }),
    [bus],
  );

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const lowRes = window.matchMedia("(max-width: 820px), (pointer: coarse)").matches || !!conn?.saveData;
    const store = new FrameStore(lowRes ? "m" : "d");

    gsap.registerPlugin(ScrollTrigger);

    // ---- smooth scrolling (Lenis) wired into GSAP's ticker ----------------------------------
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenis.stop(); // until the first frames are in
    }

    // ---- measuring: re-done on resize, orientation change, scrollbar show/hide --------------
    let W = 0, H = 0, dpr = 1;
    const measure = () => {
      W = document.documentElement.clientWidth; // excludes the scrollbar
      H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.imageSmoothingQuality = "high";
    };

    // ---- render: one call per scroll tick ---------------------------------------------------
    const state = { px: 0 };
    let lastGlobal = -1;
    let lastDir = 1;
    let currentGlobal = 0;
    const render = () => {
      const loc = locate(state.px);
      const focal = focalFor(loc.seg.name, loc.frame, W < H, W, H);
      const L = coverLayout(W, H, focal);
      if (loc.global !== lastGlobal) { lastDir = loc.global >= lastGlobal ? 1 : -1; lastGlobal = loc.global; }
      currentGlobal = loc.global;
      store.focusOn(loc.global, lastDir);
      const bmp = store.nearest(loc.global);
      if (bmp) ctx.drawImage(bmp, L.ox * dpr, L.oy * dpr, VW * L.s * dpr, VH * L.s * dpr);
      bus.emit({ clip: loc.seg.name, frame: loc.frame, global: loc.global, film: loc.film, outro: loc.outro, layout: L, reduced });
    };
    store.onBitmap = (g) => { if (g === currentGlobal) render(); };

    measure();
    render();

    const onResize = () => { measure(); render(); ScrollTrigger.refresh(); };
    const ro = new ResizeObserver(onResize);
    ro.observe(document.documentElement);
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    window.visualViewport?.addEventListener("resize", onResize);

    // ---- scroll scrub ---------------------------------------------------------------------
    const tween = gsap.to(state, {
      px: TOTAL_PX,
      ease: "none",
      onUpdate: render,
      scrollTrigger: { trigger: spacerRef.current!, start: "top top", end: "bottom bottom", scrub: reduced ? true : 1 },
    });

    // ---- progressive preload -------------------------------------------------------------
    store.onProgress = (g, total) => {
      setPct(Math.min(100, Math.round((g / total) * 100)));
      setStream(Math.round(store.totalProgress * 100));
    };
    store.onGate = () => {
      setReady(true);
      lenis?.start();
      render();
    };
    store.start();
    const streamTimer = window.setInterval(() => {
      const v = Math.round(store.totalProgress * 100);
      setStream(v);
      if (v >= 100) window.clearInterval(streamTimer);
    }, 500);

    return () => {
      window.clearInterval(streamTimer);
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
      tween.scrollTrigger?.kill();
      tween.kill();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenisRef.current = null;
      store.destroy();
    };
  }, [bus]);

  return (
    <FilmContext.Provider value={api}>
      <Loader pct={pct} ready={ready} />
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-black focus:px-3 focus:py-2 focus:text-white">
        Skip to text version
      </a>
      {/* scroll distance — fixed size known at build time, so no layout shift */}
      <div ref={spacerRef} aria-hidden="true" style={{ height: `calc(${TOTAL_PX}px + 100svh)` }} />
      <canvas ref={canvasRef} className="film-canvas" aria-hidden="true" />
      <Overlays layerRef={layerRef} />
      <Hud stream={stream} />
      <ContactDock />
    </FilmContext.Provider>
  );
}
