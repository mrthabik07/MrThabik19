"use client";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { pops, screenCopy } from "@/data/content";
import { profile } from "@/data/profile";
import { applyIntro, applyLayer, applyScreen, popLeft, popPitch, popScale, POP_TOP, POP_W } from "@/lib/overlay";
import { SCREEN_BOX, SCREEN_CLIPS } from "@/lib/screens";
import { useFilm } from "./FilmContext";
import { PopIcon } from "./Icons";

/** Everything that lives in video space: intro, gunshot pops, text pinned to the screens. */
export function Overlays({ layerRef }: { layerRef: React.RefObject<HTMLDivElement | null> }) {
  const { bus } = useFilm();
  const introRef = useRef<HTMLDivElement>(null);
  const popRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shown = useRef<boolean[]>([]);
  const screenRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    return bus.subscribe((s) => {
      const L = s.layout;
      if (layerRef.current) applyLayer(layerRef.current, L);
      if (introRef.current) applyIntro(introRef.current, s.clip, s.frame, L);

      SCREEN_CLIPS.forEach((c) => {
        const el = screenRefs.current[c];
        if (el) applyScreen(el, c, s.clip, s.frame, L);
      });

      pops.forEach((p, i) => {
        const el = popRefs.current[i];
        if (!el) return;
        const wanted = s.clip === p.clip && s.frame >= p.at && s.frame < p.until;
        const k = popScale(L);
        el.style.left = `${popLeft(L)}px`;
        el.style.top = `${POP_TOP + p.slot * popPitch(p.clip, p.until)}px`;
        if (wanted === !!shown.current[i]) return;
        shown.current[i] = wanted;
        gsap.killTweensOf(el);
        if (s.reduced) {
          gsap.set(el, { autoAlpha: wanted ? 1 : 0, scale: k });
        } else if (wanted) {
          // punchy scale-in, fired on the muzzle-flash frame
          gsap.fromTo(el, { autoAlpha: 0, scale: k * 0.35, x: 36 }, { autoAlpha: 1, scale: k, x: 0, duration: 0.32, ease: "back.out(2.8)", overwrite: true });
        } else {
          gsap.to(el, { autoAlpha: 0, scale: k * 0.88, duration: 0.16, ease: "power2.in", overwrite: true });
        }
      });
    });
  }, [bus, layerRef]);

  return (
    <div ref={layerRef as React.RefObject<HTMLDivElement>} className="film-space" aria-hidden="true">
      <div ref={introRef} className="fx-intro">
        <span className="brand">{profile.brand}</span>
        <h1>
          <span>THASEEN</span>
          <span>SHABIK N</span>
        </h1>
        <p className="role">{profile.role}</p>
        <p className="tag">{profile.tagline}</p>
      </div>

      {pops.map((p, i) => (
        <div key={`${p.clip}-${p.at}`} ref={(el) => { popRefs.current[i] = el; }} className="fx-pop" style={{ width: POP_W }}>
          <div className="k"><span>{p.kicker}</span><PopIcon k={p.icon} /></div>
          <div className="t">{p.title}</div>
          {p.sub && <div className="s">{p.sub}</div>}
        </div>
      ))}

      {SCREEN_CLIPS.map((c) => (
        <div
          key={c}
          ref={(el) => { screenRefs.current[c] = el; }}
          data-clip={c}
          className={`fx-screen ${screenCopy[c].tone}`}
          style={{ width: SCREEN_BOX[c].w, height: SCREEN_BOX[c].h }}
        >
          <div className="st">{screenCopy[c].title}</div>
          {screenCopy[c].lines.map((l) => <div className="sl" key={l}>{l}</div>)}
        </div>
      ))}
    </div>
  );
}
