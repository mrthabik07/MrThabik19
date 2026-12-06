import flashes from "./flashes.json";
import { profile as p } from "./profile";
import type { ClipName } from "@/lib/timeline";
import type { ScreenClip } from "@/lib/screens";

export type IconKey =
  | "factory" | "graduation" | "building" | "cpu" | "bot" | "cog" | "code" | "circuit"
  | "shield" | "sheet" | "languages" | "sparkles" | "arduino";

export interface Pop {
  clip: ClipName;
  /** clip frame (1-based) of the muzzle flash that fires this item */
  at: number;
  /** clip frame at which it leaves */
  until: number;
  /** slot in the right-hand column */
  slot: number;
  kicker: string;
  title: string;
  sub?: string;
  icon: IconKey;
}

const A = flashes.shotA;   // 5 shots   (detected by scripts/detect-flashes.py)
const B = flashes.shotB;   // 7 + 3 shots

export const pops: Pop[] = [
  // --- shotA: achievements -------------------------------------------------
  { clip: "shotA", at: A[0], until: 290, slot: 0, kicker: "ACHIEVEMENT UNLOCKED", title: "SHIFT IN-CHARGE · OPED", sub: "TVS Sundaram-Clayton · Oragadam", icon: "factory" },
  { clip: "shotA", at: A[1], until: 290, slot: 1, kicker: "ACHIEVEMENT UNLOCKED", title: "OPED · PLANT 1 & 2", sub: "Leads 2 engineers + 24 operators per shift", icon: "cog" },
  { clip: "shotA", at: A[2], until: 290, slot: 2, kicker: "ACHIEVEMENT UNLOCKED", title: "EEE DIPLOMA · 78%", sub: "Govt Polytechnic College, Usilampatti", icon: "graduation" },
  { clip: "shotA", at: A[3], until: 290, slot: 3, kicker: "ACHIEVEMENT UNLOCKED", title: "eSIM · IIT BOMBAY", sub: "Certificate · 2025", icon: "cpu" },
  { clip: "shotA", at: A[4], until: 290, slot: 4, kicker: "ACHIEVEMENT UNLOCKED", title: "BSNL INTERNSHIP", sub: "2024", icon: "building" },
  // --- shotB burst 1: skills ------------------------------------------------
  { clip: "shotB", at: B[0], until: 160, slot: 0, kicker: "SKILL UNLOCKED", title: "FANUC & ABB ROBOTS", icon: "bot" },
  { clip: "shotB", at: B[1], until: 160, slot: 1, kicker: "SKILL UNLOCKED", title: "TEACH PENDANT", icon: "bot" },
  { clip: "shotB", at: B[2], until: 160, slot: 2, kicker: "SKILL UNLOCKED", title: "VMC PROGRAMS & OFFSETS", icon: "cog" },
  { clip: "shotB", at: B[3], until: 160, slot: 3, kicker: "SKILL UNLOCKED", title: "G-CODE / M-CODE EDITING", icon: "code" },
  { clip: "shotB", at: B[4], until: 160, slot: 4, kicker: "SKILL UNLOCKED", title: "CYCLE TIME IMPROVEMENT", icon: "circuit" },
  { clip: "shotB", at: B[5], until: 160, slot: 5, kicker: "SKILL UNLOCKED", title: "5S & SAFETY", icon: "shield" },
  { clip: "shotB", at: B[6], until: 160, slot: 6, kicker: "SKILL UNLOCKED", title: "DIE SPRAY TOOL", icon: "sheet" },
  // --- shotB burst 2 --------------------------------------------------------
  { clip: "shotB", at: B[7], until: 241, slot: 0, kicker: "TOOL UNLOCKED", title: "ARDUINO UNO", sub: "Hybrid power system monitoring", icon: "arduino" },
  { clip: "shotB", at: B[8], until: 241, slot: 1, kicker: "LANGUAGES", title: "TAMIL · ENGLISH", icon: "languages" },
  { clip: "shotB", at: B[9], until: 241, slot: 2, kicker: "TOOL UNLOCKED", title: "CHATGPT", icon: "sparkles" },
];

export interface ScreenCopy {
  mission: string;
  title: string;
  lines: string[];
  /** dark text on a white screen, or glowing text on the dark neon panel */
  tone: "paper" | "neon";
}

/** Plain bold text that sits directly on the screens in the footage. */
export const screenCopy: Record<ScreenClip, ScreenCopy> = {
  clip1: { mission: "ABOUT", title: "ABOUT", tone: "paper", lines: ["EEE DIPLOMA ENGINEER", "SHIFT IN-CHARGE · OPED", "DINDIGUL · TAMIL NADU"] },
  clip2: { mission: "SKILLS", title: "SKILLS", tone: "neon", lines: ["FANUC · ABB · VMC", "G/M-CODE · 5S · CAD"] },
  clip3: { mission: "PROJECTS", title: "PROJECTS", tone: "paper", lines: [p.project.title.toUpperCase(), "SOLAR PV + WIND", "150W MOSFET INVERTER", "ARDUINO UNO MONITORING"] },
  clip4: { mission: "EXPERIENCE", title: "EXPERIENCE", tone: "paper", lines: ["SHIFT IN-CHARGE (OPED)", "TVS SUNDARAM-CLAYTON", "PLANT 1 & 2 · LEADS 26", "MAY 2025 – AUG 2026", "BSNL INTERNSHIP · 2024"] },
  clip5: { mission: "CONTACT", title: "CONTACT", tone: "paper", lines: ["THASEENSHABIK.IN"] },
};

export const missions: Record<ClipName, string> = {
  shotC: "MISSION 01 · INTRO",
  shotA: "MISSION 02 · ACHIEVEMENTS",
  shotB: "MISSION 03 · SKILLS",
  clip1: "MISSION 04 · ABOUT",
  clip2: "MISSION 05 · SKILLS",
  clip3: "MISSION 06 · PROJECTS",
  clip4: "MISSION 07 · EXPERIENCE",
  clip5: "MISSION 08 · CONTACT",
};
