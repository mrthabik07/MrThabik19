"use client";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/profile";

export function Loader({ pct, ready }: { pct: number; ready: boolean }) {
  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07060a] text-white"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          role="status"
          aria-live="polite"
          aria-label={`Loading ${pct} percent`}
        >
          <div className="pointer-events-none absolute inset-0 opacity-60" style={{ background: "radial-gradient(60% 50% at 50% 55%, rgba(255,46,136,.22), transparent 70%), radial-gradient(45% 40% at 70% 40%, rgba(255,122,26,.18), transparent 70%)" }} />
          <p className="relative mb-3 font-sans text-[11px] font-extrabold tracking-[0.5em] text-sunset">{profile.brand}</p>
          <h1 className="relative font-display text-[clamp(44px,9vw,120px)] uppercase leading-none tracking-wide">
            Loading <span className="bg-gradient-to-r from-sunset to-magenta bg-clip-text text-transparent">World</span>
          </h1>
          <div className="relative mt-8 font-display text-[clamp(64px,14vw,180px)] leading-none tabular-nums" style={{ textShadow: "0 0 30px rgba(255,46,136,.5)" }}>
            {pct}<span className="text-[0.4em] text-sunset">%</span>
          </div>
          <div className="relative mt-6 h-[6px] w-[min(520px,78vw)] overflow-hidden bg-white/10">
            <motion.div className="h-full bg-gradient-to-r from-sunset to-magenta" style={{ boxShadow: "0 0 18px rgba(255,46,136,.9)" }} animate={{ width: `${pct}%` }} transition={{ ease: "easeOut", duration: 0.25 }} />
          </div>
          <p className="relative mt-5 font-sans text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Streaming open world · scroll to play</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
