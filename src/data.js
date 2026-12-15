export const ME = {
  first: 'Thaseen',
  full: 'Thaseen Shabik N',
  email: 'shabikthaseen514@gmail.com',
  github: 'https://github.com/mrthabik',
  resume: '/Thaseen-Shabik-Resume.pdf',
};

export const FILMS = [
  { id: 'robot', kind: 'Robotics', title: 'FANUC and ABB robot programs', line: 'Teach-pendant edits that shorten handling cycles.' },
  { id: 'gcode', kind: 'CNC', title: 'VMC programs and tool offsets', line: 'G-code and M-code tuned for cycle time and machining speed.' },
  { id: 'power', kind: 'Academic project', title: 'Hybrid power system', line: '12V solar PV and a 12V wind turbine charging one battery.' },
  { id: 'hpdc', kind: 'Manufacturing', title: 'High-pressure die casting', line: 'Plant 1 and Plant 2 shift operations at TVS Sundaram-Clayton.' },
  { id: 'meter', kind: 'Embedded', title: 'Voltage and current monitor', line: 'Arduino Uno with an LCD showing live readings.' },
  { id: 'sld', kind: 'Electrical design', title: 'Single-line diagrams', line: 'SEE Electrical CAD schematics and engineering drawings.' },
  { id: 'cycle', kind: 'Improvement', title: 'Cycle time reduction', line: 'Root cause analysis on stoppages and setup losses.' },
  { id: 'safety', kind: 'Shift leadership', title: 'Toolbox talks and 5S', line: 'Daily safety briefings and workplace discipline.' },
];

export const PROJECTS = [
  {
    kind: 'Academic project',
    name: 'Hybrid Power System',
    hook: 'Two renewable sources, one stable battery.',
    beats: [
      ['The problem', 'A single renewable source is unreliable. I wanted a demonstration model where sun and wind both feed one 12V battery.'],
      ['What I built', 'A 12V solar PV panel and a 12V DC motor wind turbine charging a 12V battery, with a 150W DC-to-220V AC MOSFET inverter running a 10W LED load.'],
      ['The result', 'Improved dual-source charging and a stabilized inverter output, with real-time voltage and current on an Arduino Uno and LCD.'],
    ],
    stack: 'Solar PV · DC wind turbine · MOSFET inverter · Arduino Uno · LCD',
  },
  {
    kind: 'Shop floor',
    name: 'Cycle Time Reduction',
    hook: 'Faster programs, fewer stoppages.',
    beats: [
      ['The problem', 'In high-pressure die casting, slow machining programs and robot handling steps add seconds to every part.'],
      ['What I built', 'Created and edited VMC programs in G-code and M-code with tool offsets, and edited FANUC and ABB robot programs on the teach pendant.'],
      ['The result', 'Improved robot cycle time, the handling process, processing speed and machining speed, and reduced line breakdown time with technicians.'],
    ],
    stack: 'VMC · G-code · M-code · FANUC · ABB · Teach pendant',
  },
  {
    kind: 'Leadership',
    name: 'Running the Shift',
    hook: 'A calm line is a safe line.',
    beats: [
      ['The problem', 'Two plants, one shift, and a die casting line where a setup stoppage ripples through everything downstream.'],
      ['What I built', 'A daily rhythm of toolbox talks, 5S discipline and safety protocols, leading 2 OPED engineers and 24 production operators.'],
      ['The result', 'Mechanical and setup stoppages resolved with technicians, which reduced line breakdown time across Plant 1 and Plant 2.'],
    ],
    stack: 'HPDC · 5S · Safety · Root cause analysis · Shift management',
  },
];

// tone: k = black, b = blue, w = white
export const SKILLS = [
  ['FANUC robots','k'],['ABB robots','k'],['Robot program editing','k'],['Teach pendant','k'],['Touch-ups','k'],['Cycle time improvement','k'],
  ['VMC operation','k'],['VMC programming','k'],['G-code','k'],['M-code','k'],['Tool offsets','k'],['Fixtures','k'],['Hydraulic cylinders','k'],['Machining tools','k'],['Boring','k'],['Milling','k'],
  ['HPDC','b'],['Die-cooling spray tool','b'],['5S','b'],['Root cause analysis','b'],['Cycle time reduction','b'],['Workplace safety','b'],['Shift management','b'],['Team leadership','b'],
  ['SEE Electrical CAD','w'],['eSim','w'],['Control schematics','w'],['Single-line diagrams','w'],['Engineering drawings','w'],['Telecom electrical','w'],
  ['MS Excel','w'],['MS Word','w'],['MS PowerPoint','w'],['MS Teams','w'],['Outlook','w'],['OneDrive','w'],['SharePoint','w'],['Generative AI','w'],
  ['Tamil','w'],['English','w'],
];

// year = decimal year used to place the hand on the dial
export const JOURNEY = [
  { year: 2021.4, label: '2021', period: '2021 – 2022', title: 'SSLC, 10th Standard', place: 'CSI Higher Secondary School', line: 'Finished school with 60%, then moved into engineering.' },
  { year: 2022.5, label: '2022', period: '2022 – 2025', title: 'Diploma in Electrical and Electronics Engineering', place: 'Government Polytechnic College, Usilampatti, Madurai', line: '78%, First Class with Distinction.' },
  { year: 2024.04, label: '2024', period: 'January 2024', title: 'Naan Mudhalvan', place: 'Government of Tamil Nadu, with Microsoft and Infispark', line: 'AI, digital productivity, entrepreneurship, employability and communication tracks.' },
  { year: 2024.4, label: '2024', period: 'May – June 2024', title: 'BSNL Industrial Internship', place: 'BSNL Madurai and Rajiv Gandhi Memorial Telecom Training Centre, Chennai', line: '25 days on electrical infrastructure management in a telecom model.' },
  { year: 2025.17, label: '2025', period: 'March 2025', title: 'eSim Circuit Simulation', place: 'IIT Bombay, Spoken Tutorial Project', line: 'Certified with a score of 71.43%.' },
  { year: 2025.45, label: '2025', period: 'May 2025 – August 2026', title: 'Shift In-Charge, OPED', place: 'TVS Sundaram-Clayton, Oragadam Plant, Chennai', line: 'Led 2 OPED engineers and 24 operators across Plant 1 and Plant 2.' },
  { year: 2026.75, label: '2026', period: 'What’s next', title: 'Automation and manufacturing engineering', place: 'Open to new work', line: 'Taking shop-floor experience into the next build.' },
];

export const ACHIEVEMENTS = [
  { n: 78, suffix: '%', cap: 'Diploma in EEE', sub: 'First Class with Distinction · 2022 – 2025' },
  { n: 26, suffix: '', cap: 'People on my shift', sub: '2 OPED engineers + 24 operators' },
  { n: 2, suffix: '', cap: 'Plants led', sub: 'Plant 1 and Plant 2 · HPDC division' },
  { n: 25, suffix: '', cap: 'Day telecom internship', sub: 'BSNL Madurai · May 13 – June 10, 2024' },
  { n: 71.43, suffix: '%', dec: 2, cap: 'eSim certification score', sub: 'IIT Bombay · Spoken Tutorial · March 2025' },
  { n: 2, suffix: '', cap: 'Robot brands programmed', sub: 'FANUC and ABB · teach pendant' },
];

export const CERTS = [
  ['Diploma in Electrical and Electronics Engineering', 'Government Polytechnic College, Usilampatti'],
  ['Naan Mudhalvan: Artificial Intelligence', 'Government of Tamil Nadu · Microsoft · Infispark'],
  ['Naan Mudhalvan: Digital Productivity', 'Government of Tamil Nadu · Microsoft · Infispark'],
  ['Naan Mudhalvan: Entrepreneurship', 'Government of Tamil Nadu · Microsoft · Infispark'],
  ['Naan Mudhalvan: Employability and Communication', 'Government of Tamil Nadu · Microsoft · Infispark'],
  ['BSNL Industrial Internship, 25 days', 'BSNL Madurai · RGM Telecom Training Centre'],
  ['eSim Circuit Simulation Certification', 'IIT Bombay · Spoken Tutorial Project'],
];
