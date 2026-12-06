/* =====================================================================
   YOUR CONTENT LIVES HERE. This is the only source file you need to edit.
   Every fact below comes from Thaseen Shabik N's résumé.
   Files to replace are listed in SETUP-GUIDE.md (public/ folder).
   ===================================================================== */

export const profile = {
  name: "Thaseen Shabik N",
  first: "Thaseen",
  role: "Production Engineer",
  stack: ["FANUC Robots", "ABB Robots", "VMC · G-code", "HPDC", "5S"],
  location: "Dindigul, Tamil Nadu",
  /** IANA time zone, e.g. "Asia/Kolkata", "Europe/London", "America/New_York" */
  timezone: "Asia/Kolkata",
  /** Short label shown after the clock, e.g. "IST", "GMT", "EST" */
  timezoneLabel: "IST",
  intro:
    "Electrical and Electronics Engineering diploma holder who led a 26-person shift in High-Pressure Die Casting at TVS Sundaram-Clayton, working with VMC programs and FANUC and ABB robots.",
  links: {
    github: "https://github.com/mrthabik",
    linkedin: "https://in.linkedin.com/in/thaseen-shabik-4347a92a8",
    email: "shabikthaseen514@gmail.com",
    /** A PDF inside public/. Also replace public/images/resume-page.png */
    resume: "/resume.pdf",
  },
};

/** Meta tags (browser tab, search results, link previews). */
export const site = {
  // TODO: replace with your real address after the first publish, then publish again.
  url: "https://your-site.example.com",
  title: "Thaseen Shabik N · Production Engineer",
  description:
    "Portfolio of Thaseen Shabik N, an Electrical and Electronics Engineering diploma holder and former Shift In-Charge in High-Pressure Die Casting, with VMC and FANUC and ABB robot programming experience.",
};

/** Signature shown in the header, loading screen and book covers.
    It is drawn automatically from `text`. */
export const signature = {
  text: "Thaseen Shabik",
};

/** Headings and short sentences across the page. */
export const copy = {
  status: "Open to work",
  headline: "I keep die casting lines safe, fast and running.",
  work: {
    heading: "Three things I owned on the shop floor.",
    intro: "Taken from my résumé: what the job was, what I did and what it covered.",
  },
  projects: {
    heading: "Something I built.",
    moreTitle: "More on GitHub.",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I work with.",
  contactIntro:
    "Everything about me is on this desk. Drag things around, open the résumé, take my card or stamp your way to LinkedIn.",
  deskNote: "Open to Production, Robotics & Electrical Engineer roles",
  deskNoteSmall: "Based in Dindigul",
  photoCaption: "Dindigul, 2026",
  year: "2026",
};

/** Text inside the book pages. Keep it short so it fits on a page. */
export const about = {
  paragraphs: [
    "Electrical and Electronics Engineering diploma holder (78%, First Class with Distinction) and shift in-charge with hands-on manufacturing experience in High-Pressure Die Casting at TVS Sundaram-Clayton.",
    "I work with VMC programs and tool offsets, FANUC and ABB robots and cycle time, and I keep shifts safe with daily toolbox talks and 5S.",
  ],
  values: [
    "Safety first: toolbox talks every shift and 5S discipline.",
    "Fix the cause: work with technicians to clear mechanical and setup stoppages.",
    "Shorter cycles: better programs, tool offsets and robot handling.",
    "Lead from the floor: 2 engineers and 24 operators on every shift.",
  ],
  /** Set to "" to hide */
  award: "",
};

/** The code that types itself on the 3D monitor. Keep values short. */
export const screenCode = {
  shipped: [
    { key: "team", value: "26 people per shift" },
    { key: "plants", value: "Plant 1 and Plant 2" },
    { key: "robots", value: "FANUC + ABB" },
  ],
};

/** The 4 big numbers under the hero. */
export const metrics = [
  { value: "26", label: "people on my shift" },
  { value: "2", label: "plants covered" },
  { value: "2", label: "robot brands programmed" },
  { value: "78%", label: "diploma score, Distinction" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "shift",
    tag: "Shift leadership · HPDC",
    title: "Running a 26-person shift across two plants.",
    summary: "Led day-to-day HPDC shift operations in Plant 1 and Plant 2.",
    problem: "Die casting lines depend on machines, robots and people working together, and every stoppage costs production.",
    approach: [
      "Led 2 OPED engineers and 24 production operators",
      "Cleared mechanical and setup stoppages with technicians, cutting line breakdown time",
      "Held daily toolbox talks and kept 5S discipline",
    ],
    result: [
      { value: "26", label: "people on the shift" },
      { value: "2", label: "plants covered" },
    ],
    stack: ["HPDC", "Shift management", "5S", "Root cause analysis"],
    diagram: [
      { label: "Toolbox talk", kind: "in" },
      { label: "Shift operations", kind: "aws" },
      { label: "Stoppage", kind: "db" },
      { label: "Fix with technicians", kind: "aws" },
      { label: "Line running", kind: "out" },
    ],
  },
  {
    id: "cycle",
    tag: "VMC · Robotics",
    title: "Shorter cycles from programs and robots.",
    summary: "Edited VMC and FANUC / ABB robot programs to improve cycle time.",
    problem: "Cycle time and part handling decide how much a die casting cell can produce.",
    approach: [
      "Created and edited VMC programs (G-code, M-code) and tool offsets for better cycle time and machining speed",
      "Edited FANUC and ABB robot programs on the teach pendant to improve cycle time and handling",
      "Maintained VMC fixtures, hydraulic cylinders and the die-cooling spray tool",
    ],
    result: [
      { value: "FANUC + ABB", label: "robots programmed" },
      { value: "G + M code", label: "VMC programs" },
    ],
    stack: ["FANUC", "ABB", "VMC", "G-code", "M-code"],
    diagram: [
      { label: "VMC / robot cell", kind: "in" },
      { label: "Edit program", kind: "ai" },
      { label: "Tool offsets", kind: "aws" },
      { label: "Touch-ups", kind: "db" },
      { label: "Better cycle time", kind: "out" },
    ],
  },
  {
    id: "hybrid",
    tag: "Academic project · Energy",
    title: "Solar and wind charging one battery.",
    summary: "Solar and wind demo model with live voltage and current monitoring.",
    problem: "Show how two small renewable sources can share one battery and still power an AC load.",
    approach: [
      "Combined a 12V solar PV panel and a 12V DC motor wind turbine to charge a 12V battery",
      "Stabilised a 150W DC-to-220V AC MOSFET inverter driving a 10W LED load",
      "Built real-time voltage and current monitoring with an Arduino Uno and LCD",
    ],
    result: [
      { value: "150 W", label: "inverter" },
      { value: "12 V", label: "dual-source charging" },
      { value: "10 W", label: "LED load" },
    ],
    stack: ["Solar PV", "Wind turbine", "Arduino Uno", "MOSFET inverter"],
    diagram: [
      { label: "Solar PV", kind: "in" },
      { label: "Wind turbine", kind: "in" },
      { label: "12V battery", kind: "db" },
      { label: "150W inverter", kind: "aws" },
      { label: "LED load", kind: "out" },
    ],
  },
];

/** First entry = your current/main job. The rest = education and courses. */
export const experience = [
  {
    role: "Shift In-Charge, OPED",
    company: "TVS Sundaram-Clayton",
    period: "May 2025 – Aug 2026",
    place: "Oragadam, Chennai",
    points: [
      "Led the HPDC shift in Plant 1 and Plant 2: 2 OPED engineers and 24 operators",
      "Edited VMC programs (G-code, M-code) and tool offsets for better cycle time",
      "Programmed FANUC and ABB robots on the teach pendant",
      "Cleared mechanical and setup stoppages with technicians",
      "Ran daily toolbox talks, safety protocols and 5S",
    ],
  },
  {
    role: "Diploma in Electrical and Electronics Engineering",
    company: "Government Polytechnic College, Usilampatti",
    period: "2022 – 2025",
    place: "Madurai",
    points: ["78%, First Class with Distinction"],
  },
  {
    role: "SSLC (10th Standard)",
    company: "CSI Higher Secondary School",
    period: "2021 – 2022",
    place: "Tamil Nadu",
    points: ["60%"],
  },
];

/** The first project gets the large card. image: "" shows a built-in chat mock-up. */
export const projects = [
  {
    title: "Hybrid Power System",
    tag: "Featured · Academic project",
    description:
      "A solar and wind demo model that charges a 12V battery, runs a 150W inverter with a 10W LED load and shows live voltage and current on an LCD.",
    stack: ["Solar PV", "Wind turbine", "Arduino Uno", "MOSFET inverter"],
    repo: "",
    live: "",
    image: "/images/hybrid-power-diagram.png",
  },
];

/** One look per book: the 3D book on the desk and the reader's cover share it.
    Keep the keys; change titles, subtitles and colours. */
export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Thaseen Shabik", sub: "Production Engineer", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am and how I work", color: "#22396e" },
  work: { title: "Selected work", sub: "Jobs I owned", color: "#8a6420" },
  projects: { title: "Projects", sub: "Built in college", color: "#7a2a22" },
  journey: { title: "My journey", sub: "How I got here", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "The toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Let's talk", color: "#8f5a1e" },
};

/** The roadmap. 8 entries looks best. The first 4 and the rest fill two book pages. */
export const journey = [
  { year: "2022", title: "Started my diploma", place: "Government Polytechnic College, Usilampatti", text: "Began the Diploma in Electrical and Electronics Engineering.", tag: "Education" },
  { year: "2024", title: "Naan Mudhalvan training", place: "Government of Tamil Nadu, Microsoft, Infispark", text: "AI, digital productivity, entrepreneurship, employability and communication tracks.", tag: "Training" },
  { year: "2024", title: "BSNL internship", place: "BSNL Madurai and Chennai", text: "25 days on electrical infrastructure management in a telecom model.", tag: "Internship" },
  { year: "2025", title: "eSim certification", place: "IIT Bombay", text: "Circuit simulation certification through the Spoken Tutorial Project, score 71.43%.", tag: "Certification" },
  { year: "2025", title: "Finished my diploma", place: "Government Polytechnic College, Usilampatti", text: "78%, First Class with Distinction, with a hybrid solar and wind power project.", tag: "Education" },
  { year: "2025", title: "Shift In-Charge, OPED", place: "TVS Sundaram-Clayton, Oragadam", text: "Joined in May and led a team of 26 across Plant 1 and Plant 2.", tag: "Engineering" },
  { year: "2026", title: "Finished at TVS", place: "TVS Sundaram-Clayton", text: "Completed my time as Shift In-Charge (May 2025 – August 2026).", tag: "Milestone" },
  { year: "Next", title: "Your plant?", place: "Production · Robotics · Electrical", text: "Looking for the next role in production engineering, automation or electrical work.", tag: "Open to work" },
];

/** Not used while empty: the "More on GitHub" card is hidden. */
export const moreRepos: { name: string; note: string }[] = [];

export const skills = [
  { group: "Robotics & Automation", items: ["FANUC robots", "ABB robots", "Teach pendant", "Program editing", "Cycle time improvement"] },
  { group: "Machining & CNC", items: ["VMC programming", "G-code", "M-code", "Tool offsets", "Fixtures", "Milling & boring"] },
  { group: "Manufacturing", items: ["HPDC", "5S", "Root cause analysis", "Workplace safety", "Shift management", "Team leadership"] },
  { group: "Electrical & Design", items: ["SEE Electrical CAD", "eSim simulation", "Control schematics", "Single-line diagrams", "Engineering drawings"] },
  { group: "Software & Languages", items: ["MS Excel, Word, PowerPoint", "Teams", "Outlook", "ChatGPT", "Tamil", "English"] },
];
