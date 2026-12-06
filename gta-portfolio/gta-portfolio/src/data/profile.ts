/**
 * Everything shown on the site comes from this file — only facts from the resume.
 * Fill in the empty contact fields (email / LinkedIn / GitHub). Empty fields are hidden in production
 * and shown as "add in src/data/profile.ts" placeholders in dev. Put your resume PDF at public/Thaseen-Shabik-Resume.pdf
 */
export const profile = {
  name: "Thaseen Shabik N",
  brand: "MR THABIK",
  role: "Electrical & Electronics Engineer",
  tagline: "Ex-Shift In-Charge · High-Pressure Die Casting",
  location: "Dindigul, Tamil Nadu, India",
  site: "https://thaseenshabik.in",
  description:
    "Thaseen Shabik N — EEE diploma engineer and former Production Engineering shift in-charge at TVS Sundaram-Clayton (Oragadam). FANUC and ABB robot programming, VMC programs and offsets, die casting, 5S and safety.",
  contact: {
    email: "shabikthaseen514@gmail.com",
    linkedin: "https://www.linkedin.com/in/thaseen-shabik-4347a92a8",
    github: "https://github.com/mrthabik",
    resume: "/Thaseen-Shabik-Resume.pdf",
  },
  about: [
    "EEE diploma engineer from Dindigul, Tamil Nadu.",
    "Production Engineering shift in-charge (OPED) in high-pressure die casting.",
    "Languages: Tamil, English.",
  ],
  education: "Diploma in Electrical & Electronics Engineering — Govt Polytechnic College, Usilampatti, Madurai · 2022–2025 · 78%",
  experience: {
    title: "Shift In-Charge, Online Production Engineering Department (OPED)",
    company: "TVS Sundaram-Clayton, Oragadam Plant, Chennai",
    detail: "High-pressure die casting · OPED for Plant 1 & Plant 2 · leads 2 OPED engineers + 24 production operators per shift",
    period: "May 2025 – Aug 2026",
  },
  internship: "BSNL Madurai / RGMTTC Chennai · 25-day Electrical Infra Management in Telecom internship · 2024",
  certificate: "eSim circuit simulation certificate, IIT Bombay (Spoken Tutorial) · 2025",
  project: {
    title: "Hybrid Power System",
    detail: "Solar PV + wind DC motor · 150W MOSFET inverter · Arduino Uno monitoring",
  },
  skills: [
    "FANUC & ABB robot programming",
    "Teach pendant",
    "VMC programs & offsets",
    "G-code / M-code editing",
    "VMC fixtures, hydraulic cylinders & tooling",
    "Die-cooling spray tool & maintenance",
    "SEE Electrical CAD",
    "eSim",
    "5S & safety",
    "MS Office",
    "ChatGPT",
  ],
} as const;
