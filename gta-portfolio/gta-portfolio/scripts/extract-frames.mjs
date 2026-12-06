#!/usr/bin/env node
/**
 * Extract every clip into WebP frame sequences.
 *   public/frames/<clip>/d/0001.webp   (1920px wide, q85)  desktop
 *   public/frames/<clip>/m/0001.webp   (960px wide,  q85)  mobile
 * Original frame rate, every source frame kept (-fps_mode passthrough):
 * no denoise, no interpolation, no motion blending.
 * Also writes src/data/manifest.json (frame counts + fps per clip).
 *
 * Usage: node scripts/extract-frames.mjs [--force]
 * Needs ffmpeg + ffprobe on PATH (ffmpeg must include libwebp).
 */
import { spawnSync, spawn } from "node:child_process";
import { mkdirSync, readdirSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "source-clips");
const OUT = join(ROOT, "public", "frames");
const FORCE = process.argv.includes("--force");
// Playback order = film order
const ORDER = ["shotC", "shotA", "shotB", "clip1", "clip2", "clip3", "clip4", "clip5"];
const SETS = { d: 1920, m: 960 };

const probe = (file) => {
  const r = spawnSync("ffprobe", ["-v","error","-select_streams","v:0","-count_frames",
    "-show_entries","stream=width,height,r_frame_rate,nb_read_frames,duration","-of","json",file], { encoding: "utf8" });
  if (r.status !== 0) throw new Error("ffprobe failed for " + file + "\n" + r.stderr);
  const s = JSON.parse(r.stdout).streams[0];
  const [n, d] = s.r_frame_rate.split("/").map(Number);
  return { width: +s.width, height: +s.height, fps: n / d, frames: +s.nb_read_frames, duration: +s.duration };
};

const run = (args) => new Promise((res, rej) => {
  const p = spawn("ffmpeg", args, { stdio: ["ignore", "ignore", "pipe"] });
  let err = ""; p.stderr.on("data", (d) => (err += d));
  p.on("close", (c) => (c === 0 ? res() : rej(new Error(err.slice(-800)))));
});

const manifest = { clips: [] };
for (const name of ORDER) {
  const file = join(SRC, name + ".mp4");
  if (!existsSync(file)) { console.error("Missing " + file); process.exit(1); }
  const info = probe(file);
  console.log(`\n▶ ${name}: ${info.width}x${info.height} @ ${info.fps.toFixed(3)}fps, ${info.frames} frames`);
  for (const [key, width] of Object.entries(SETS)) {
    const dir = join(OUT, name, key);
    if (existsSync(dir) && !FORCE && readdirSync(dir).length === info.frames) { console.log(`  ${key}: already extracted`); continue; }
    rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
    // remove the small corner sparkle mark baked into the source footage (set KEEP_MARK=1 to skip)
    const k = info.width / 1920;
    const chain = [];
    if (!process.env.KEEP_MARK) {
      const box = (x, y, w, h, en) => `delogo=x=${Math.round(x*k)}:y=${Math.round(y*k)}:w=${Math.round(w*k)}:h=${Math.round(h*k)}${en ? `:enable='${en}'` : ""}`;
      // shotA: the mark sits bottom-LEFT for frames 1-251 and bottom-RIGHT afterwards; every other clip: bottom-right
      if (name === "shotA") chain.push(box(120, 852, 115, 100, "between(n,0,251)"), box(1685, 858, 115, 100, "gte(n,252)"));
      else chain.push(box(1685, 858, 115, 100));
    }
    if (info.width !== width) chain.push(`scale=${width}:-2:flags=lanczos`);
    const scale = chain.length ? ["-vf", chain.join(",")] : [];
    await run(["-v","error","-y","-i",file,"-fps_mode","passthrough",...scale,
      "-c:v","libwebp","-quality","85","-compression_level","5","-preset","default","-an",
      "-start_number","1", join(dir, "%04d.webp")]);
    console.log(`  ${key}: ${readdirSync(dir).length} frames @ ${width}px`);
  }
  manifest.clips.push({ name, frames: info.frames, fps: +info.fps.toFixed(3), duration: +info.duration.toFixed(3),
    width: info.width, height: info.height });
}
mkdirSync(join(ROOT, "src", "data"), { recursive: true });
writeFileSync(join(ROOT, "src", "data", "manifest.json"), JSON.stringify(manifest));
console.log("\n✔ done — manifest written to src/data/manifest.json");
