"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { missions } from "@/data/content";
import { useFilm } from "./FilmContext";

/** Minimal HUD: mission label (top-left), progress bar on the left edge, skip + stream status. Kept to the frame edges so it never covers the person. */
export function Hud({ stream }: { stream: number }) {
  const { bus, scrollToEnd } = useFilm();
  const [mission, setMission] = useState(missions.shotC);
  const bar = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLDivElement>(null);
  const last = useRef("");

  useEffect(() => bus.subscribe((s) => {
    const m = missions[s.clip];
    if (m !== last.current) { last.current = m; setMission(m); }
    if (bar.current) bar.current.style.transform = `scaleY(${Math.min(1, s.film + s.outro * 0.0001)})`;
    if (cue.current) cue.current.style.opacity = s.clip === "shotC" && s.frame < 40 ? "1" : "0";
  }), [bus]);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 font-sans text-white">
      <div className="absolute left-5 top-4 md:left-8 md:top-5" aria-hidden>
        <span className="bg-gradient-to-r from-sunset to-magenta bg-clip-text font-display text-[26px] uppercase leading-none tracking-wide text-transparent md:text-[34px]" style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,.7))" }}>
          Mr Thabik
        </span>
      </div>
      <div className="absolute left-5 top-[52px] overflow-hidden md:left-8 md:top-[66px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={mission}
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="text-[10px] font-extrabold uppercase tracking-[0.32em] md:text-xs"
            style={{ textShadow: "0 0 10px rgba(255,46,136,.9), 0 1px 6px rgba(0,0,0,.7)" }}
          >
            <span className="mr-2 inline-block h-[7px] w-[7px] bg-magenta align-middle" style={{ boxShadow: "0 0 8px #ff2e88" }} />
            {mission}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="absolute left-[10px] top-1/2 h-40 w-[3px] -translate-y-1/2 bg-white/20 md:left-4" aria-hidden>
        <div ref={bar} className="h-full w-full origin-top bg-gradient-to-b from-sunset to-magenta" style={{ transform: "scaleY(0)", boxShadow: "0 0 10px rgba(255,46,136,.9)" }} />
      </div>

      <button
        type="button"
        onClick={scrollToEnd}
        className="pointer-events-auto absolute right-5 top-5 text-[10px] font-extrabold uppercase tracking-[0.28em] text-white/80 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-sunset md:right-8 md:top-7 md:text-xs"
        style={{ textShadow: "0 1px 6px rgba(0,0,0,.8)" }}
      >
        Skip to contact ▸
      </button>

      {stream < 100 && (
        <p className="absolute bottom-4 right-5 text-[10px] font-bold uppercase tracking-[0.25em] text-white/60 md:right-8" style={{ textShadow: "0 1px 4px rgba(0,0,0,.8)" }}>
          Streaming {stream}%
        </p>
      )}

      <div ref={cue} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-[11px] font-extrabold uppercase tracking-[0.4em] transition-opacity duration-300" style={{ textShadow: "0 1px 8px rgba(0,0,0,.8)" }}>
        Scroll
        <span className="mx-auto mt-2 block h-8 w-px animate-pulse bg-gradient-to-b from-white to-transparent" />
      </div>
    </div>
  );
}
