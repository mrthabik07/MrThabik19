# Thaseen Shabik N — cinematic scroll-driven portfolio

One continuous film (shotC → shotA → shotB → clip1 → clip5) scrubbed by scroll on a full-screen canvas.
Next.js (App Router) · TypeScript · Tailwind · GSAP ScrollTrigger · Lenis · Framer Motion · lucide-react + simple-icons.
(Three.js was deliberately left out — nothing in this design needs it.)

## 1. Setup — exact steps

```bash
# 0. requirements: Node >= 20.9, ffmpeg (with libwebp) on PATH
# 1. put the 8 clips in source-clips/ with EXACTLY these names:
#    shotA.mp4 shotB.mp4 shotC.mp4 clip1.mp4 clip2.mp4 clip3.mp4 clip4.mp4 clip5.mp4
npm install
npm run extract        # frames -> public/frames/<clip>/d (1920px) and /m (960px) + src/data/manifest.json
# 2. edit src/data/profile.ts: email, LinkedIn, GitHub  (empty ones are hidden in production)
# 3. copy your resume to public/Thaseen-Shabik-Resume.pdf
npm run dev            # http://localhost:3000
npm run build && npm start   # production check
```

`npm run extract` keeps every source frame (`-fps_mode passthrough`), WebP quality 85, no denoise / interpolation /
blending. Add `--force` to redo. Size: ~400 MB (1920px set ≈ 290 MB, 960px ≈ 110 MB; each visitor downloads one set).

## 2. Push to GitHub, deploy on Vercel

Run `npm run extract` on your own computer first (it needs your 8 clips + ffmpeg); the frames are not in the zip.
Size: 1920px set ≈ 290 MB, 960px set ≈ 110 MB (≈ 400 MB total, ~5,000 small files, none near GitHub's 100 MB per-file limit).

**Option 1 — simplest: commit the frames to GitHub (stays under GitHub's ~1 GB recommended repo size)**
```
git init && git add . && git commit -m "portfolio"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```
Then on vercel.com → Add New → Project → import the repo → Deploy (Next.js is auto-detected, no settings needed).
Do NOT use `vercel` CLI for this option: the CLI source upload is capped at 100 MB on Hobby (1 GB on Pro). Git imports are not uploaded that way.
Note: every visitor streams one frame set (~110–290 MB), so check your plan's bandwidth.

**Option 2 — recommended for traffic: frames on object storage/CDN**
Upload `public/frames/` to Cloudflare R2 / S3 / Vercel Blob (keep `frames/<clip>/<d|m>/NNNN.webp`, enable CORS),
add `public/frames` to `.gitignore`, and set `NEXT_PUBLIC_FRAMES_BASE_URL` in Vercel → Settings → Environment Variables.
The repo then stays tiny.

`source-clips/*.mp4` is git-ignored and `.vercelignore`d.

Then add the domain `thaseenshabik.in` in Vercel → Domains.

## 3. How it works

| Piece | File |
|---|---|
| Film order, scroll ↔ frame mapping | `src/lib/timeline.ts` |
| Progressive loader (fetch all, decode a sliding window) | `src/lib/frames.ts` |
| Cover-fit, DPR-aware canvas, resize/orientation/scrollbar re-measure | `src/components/Film.tsx`, `src/lib/cover.ts` |
| Text pinned to screens (matrix3d from tracked corners) | `src/lib/homography.ts`, `src/lib/screens.ts`, `src/data/screens.json` |
| Muzzle-flash pop-ins | `src/data/flashes.json`, `src/data/content.ts`, `src/components/Overlays.tsx` |
| Content (all from your resume) | `src/data/profile.ts`, `src/data/content.ts` |

Dev tools that produced the data (already run, outputs committed; need python3 + opencv): `scripts/detect-flashes.py`
(brightness-spike flash onsets: shotA 96/121/139/154/169, shotB 35/38/41/44/47/52/60/184/192/201),
`scripts/track-screens.py` + `scripts/build-screens.py` + `scripts/track-neon.py` (screen corners, keyframes every 6 frames).
If you replace a clip, re-run them. Offline checks: `scripts/verify/`.

## 4. Notes
- Reduced motion: no Lenis smoothing, no pop animation (items just appear), scrub is direct. A text version of everything is in the DOM for screen readers/SEO.
- Portrait phones see ~30% of the 16:9 frame, so the crop pans to follow the action and the text screens.
- Tune scroll length per clip in `PX_PER_SEC` (`timeline.ts`).
