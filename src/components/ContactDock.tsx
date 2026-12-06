"use client";
import { motion } from "framer-motion";
import { Download, Linkedin, Mail } from "lucide-react";
import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";
import { useFilm } from "./FilmContext";
import { GithubIcon } from "./Icons";

const dev = process.env.NODE_ENV !== "production";

/** Final contact links. They appear while the last frame holds (the outro scroll). Empty fields are hidden in production. */
export function ContactDock() {
  const { bus } = useFilm();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => bus.subscribe((s) => {
    const el = ref.current;
    if (!el) return;
    const on = s.outro > 0.18;
    el.dataset.on = on ? "1" : "0";
    el.style.pointerEvents = on ? "auto" : "none";
  }), [bus]);

  const c = profile.contact;
  const items = [
    { key: "email", label: "Email", href: c.email ? `mailto:${c.email}` : "", icon: <Mail size={18} aria-hidden />, text: c.email },
    { key: "linkedin", label: "LinkedIn", href: c.linkedin, icon: <Linkedin size={18} aria-hidden />, text: "LinkedIn" },
    { key: "github", label: "GitHub", href: c.github, icon: <GithubIcon className="h-[18px] w-[18px] fill-current" />, text: "GitHub" },
    { key: "resume", label: "Download resume", href: c.resume, icon: <Download size={18} aria-hidden />, text: "Resume", download: true },
  ].filter((i) => i.href || dev);

  return (
    <div
      ref={ref}
      data-on="0"
      className="fixed bottom-6 right-4 z-50 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3 opacity-0 transition-all duration-500 data-[on='1']:translate-y-0 data-[on='1']:opacity-100 translate-y-6 md:bottom-10 md:right-10"
      style={{ pointerEvents: "none" }}
    >
      <p className="text-right font-sans text-[11px] font-extrabold uppercase tracking-[0.35em] text-white" style={{ textShadow: "0 0 12px rgba(255,46,136,.9), 0 1px 6px rgba(0,0,0,.8)" }}>
        Mission complete · <span className="text-sunset">Let&apos;s talk</span>
      </p>
      <div className="flex flex-wrap justify-end gap-2">
        {items.map((i) => {
          const missing = !i.href;
          return (
            <motion.a
              key={i.key}
              href={i.href || undefined}
              aria-disabled={missing || undefined}
              aria-label={i.label}
              {...(i.download ? { download: "" } : {})}
              {...(i.key !== "email" && i.href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              whileHover={missing ? undefined : { y: -3, scale: 1.04 }}
              whileTap={missing ? undefined : { scale: 0.97 }}
              className={`inline-flex items-center gap-2 border px-4 py-3 font-sans text-xs font-extrabold uppercase tracking-[0.18em] backdrop-blur-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-sunset ${
                missing ? "border-dashed border-white/30 bg-black/40 text-white/50" : "border-magenta/70 bg-black/55 text-white hover:border-sunset hover:shadow-[0_0_22px_rgba(255,122,26,.55)]"
              }`}
              style={missing ? undefined : { boxShadow: "0 0 16px rgba(255,46,136,.35)" }}
            >
              {i.icon}
              <span>{missing ? `${i.label} — add in profile.ts` : i.text}</span>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}
