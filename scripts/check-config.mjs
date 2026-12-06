// Runs before `npm run build`. Warns (never fails) about things that would ship broken.
import { existsSync, readFileSync, readdirSync } from "node:fs";
const root = new URL("..", import.meta.url).pathname;
const prof = readFileSync(root + "src/data/profile.ts", "utf8");
const warn = (m) => console.warn("\x1b[33m⚠ " + m + "\x1b[0m");
for (const f of ["email", "linkedin", "github"]) if (new RegExp(`${f}:\\s*""`).test(prof)) warn(`profile.contact.${f} is empty — that button is hidden in production. Set it in src/data/profile.ts`);
if (!existsSync(root + "public/Thaseen-Shabik-Resume.pdf")) warn("public/Thaseen-Shabik-Resume.pdf not found — the Resume button would 404. Add your PDF (or change profile.contact.resume).");
if (!existsSync(root + "public/frames/clip5/d") || readdirSync(root + "public/frames/clip5/d").length === 0) warn('No frames found — run "npm run extract" first (see README), or set NEXT_PUBLIC_FRAMES_BASE_URL.');
