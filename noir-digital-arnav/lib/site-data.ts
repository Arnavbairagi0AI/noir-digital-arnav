export const profile = {
  name: "Arnav Bairagi",
  brand: "ARNAV BAIRAGI®",
  birthDate: "2008-04-04", // Kept in private configuration; intentionally not rendered.
  school: "Andhra Education Society",
  university: "Manav Rachna University",
  degree: "B.Tech — Computer Science and Engineering",
  specialization: "Artificial Intelligence and Machine Learning",
  year: "First Year",
  github: "https://github.com/Arnavbairagi0AI",
  githubUsername: "Arnavbairagi0AI",
  linkedin: "https://www.linkedin.com/in/arnav-bairagi-956718426/"
};

export type SkillGroup = { title: string; items: string[] };
/**
 * Technologies that appear in the projects below. Groups with no items are hidden on the site.
 */
export const skillGroups: SkillGroup[] = [
  { title: "Programming languages", items: ["C", "C/C++ (Arduino sketches)", "Python"] },
  { title: "Frontend development", items: ["HTML", "CSS"] },
  { title: "Backend & databases", items: ["MySQL"] },
  { title: "AI & machine learning", items: [] },
  { title: "Electronics & embedded", items: ["Arduino Uno", "RFID (RC522)", "Bluetooth (HC-05)", "OLED display", "HC-SR04 ultrasonic sensor", "Breadboard prototyping", "Potentiometers & LEDs"] },
  { title: "Data & analytics", items: ["Power BI", "Data modelling (basics)"] },
  { title: "Design, media & tools", items: ["AutoCAD", "Arduino IDE", "GitHub"] }
];

export type MediaImage = { src: string; alt: string; caption: string };
export type MediaVideo = { src: string; poster?: string; caption: string };
export type ArtKind = "emergency" | "cad"| "checkmate";
/** Shape of a project cover. Where each card sits in the collage is set in components/project-collage.tsx. */
export type Tile = { ratio: "wide" | "tall" | "square" };

export type Project = {
  id: string;
  /** Which lane of the project map it belongs to. */
  group: "embedded" | "software" | "web" | "media";
  name: string;
  kicker: string;
  type: string;
  event?: string;
  description: string;
  highlights: string[];
  stack: string[];
  repository?: string;
  preview?: string;
  /** A real photo/screenshot. If missing, the generated cover art for `art` is used. */
  cover?: { src: string; alt: string };
  art?: ArtKind;
  images: MediaImage[];
  videos: MediaVideo[];
  tile: Tile;
};

/**
 * To show a real screenshot on any card: add the file to public/projects/<id>/,
 * then set `cover` and/or add entries to `images` / `videos`.
 */
export const projects: Project[] = [
  {
    id: "autosentry",
    group: "embedded",
    name: "AutoSentry",
    kicker: "RFID-Based Smart Parking & Authentication",
    type: "Team prototype",
    event: "Engineering Exploration · Manav Rachna University · Nov 2026",
    description:
      "A working prototype of an access-controlled parking system. A vehicle holder taps an RFID card or tag at the gate, the system authenticates it, and the entry result is shown on a small OLED display with a buzzer for feedback. Bluetooth lets a phone receive access events, and the scale model has four marked parking slots (P1–P4).",
    highlights: [
      "Built as a four-person team and presented at the Engineering Exploration project evaluation.",
      "Arduino Uno reads an RC522 RFID module, drives an OLED display and a buzzer, and talks to an HC-05 Bluetooth module.",
      "Hand-built scale model of the gate, road and parking bays, plus a printed wiring diagram of the breadboard circuit.",
      "Applications explored: residential societies, offices and campuses, security patrols, and restricted fleet yards."
    ],
    stack: ["Arduino Uno", "RC522 RFID", "OLED", "HC-05 Bluetooth", "Buzzer", "C/C++"],
    cover: { src: "/projects/autosentry/setup.jpg", alt: "AutoSentry project table with the model, laptop slides, wiring diagram and RFID cards" },
    images: [
      { src: "/projects/autosentry/setup.jpg", alt: "AutoSentry project table with the model, laptop slides, wiring diagram and RFID cards", caption: "Evaluation setup — model, slides, wiring diagram, RFID card and tag" },
      { src: "/projects/autosentry/model.jpg", alt: "Close-up of the AutoSentry gate booth with OLED display and RFID reader", caption: "Gate booth with RFID reader and OLED display" },
      { src: "/projects/autosentry/team.jpg", alt: "The AutoSentry team of four holding the model", caption: "The AutoSentry team" }
    ],
    videos: [
      { src: "/projects/autosentry/demo.mp4", poster: "/projects/autosentry/demo-poster.jpg", caption: "Demo — tapping a card at the gate" },
      { src: "/projects/autosentry/bluetooth.mp4", caption: "HC-05 Bluetooth module used for mobile alerts" }
    ],
    tile: { ratio: "wide" }
  },
  {
    id: "arduino-labs",
    group: "embedded",
    name: "Arduino Lab Experiments",
    kicker: "Hands-on circuits from the engineering labs",
    type: "Lab series",
    event: "Semester lab work · Manav Rachna University",
    description:
      "A series of Arduino lab programs: LED blink and patterns, potentiometer input on an analog pin, and ultrasonic distance sensing. These are the building blocks I later used for AutoSentry.",
    highlights: [
      "Lab 1 — LED blink and five LED patterns on digital pins 8–11.",
      "Lab 2 — potentiometer reading, LED dimming and pot-selected patterns.",
      "Lab 3 — HC-SR04 ultrasonic distance with an LED alert and a potentiometer-set threshold.",
      "Breadboard wiring done by hand and tested on a real Uno."
    ],
    stack: ["Arduino Uno", "Arduino IDE", "LEDs", "Potentiometer", "HC-SR04", "C/C++"],
    cover: { src: "/projects/arduino-labs/led-patterns.jpg", alt: "Four red LEDs lit on a breadboard connected to an Arduino Uno" },
    images: [
      { src: "/projects/arduino-labs/led-patterns.jpg", alt: "Four red LEDs lit on a breadboard connected to an Arduino Uno", caption: "LED pattern circuit" },
      { src: "/projects/arduino-labs/potentiometer.jpg", alt: "Potentiometer circuit with a yellow LED on a breadboard", caption: "Potentiometer controlling an LED" },
      { src: "/projects/arduino-labs/sketch.jpg", alt: "Arduino sketch open on a laptop next to the breadboard circuit", caption: "Sketch and circuit side by side" }
    ],
    videos: [
      { src: "/projects/arduino-labs/led-chase.mp4", caption: "LED sequence" },
      { src: "/projects/arduino-labs/pot-dimming.mp4", caption: "Potentiometer controlling the LED" }
    ],
    tile: { ratio: "wide" }
  },
  {
    id: "emergency-response",
    group: "software",
    name: "Emergency Response System",
    kicker: "Console app + MySQL database",
    type: "College project",
    description:
      "A console-based emergency reporting system written in Python and backed by a MySQL database (emergency_db, table emergency_reports). I also wrote the full project report for it.",
    highlights: [
      "Python console application that stores emergency reports in MySQL.",
      "Project report in five chapters: Introduction, Background Research, System Design & Implementation, Functionality & Results, Conclusion & Future Work.",
      "Report includes system architecture and data-flow sections, acknowledgement, certificate, index and bibliography."
    ],
    stack: ["Python", "MySQL"],
    art: "emergency",
    images: [], videos: [],
    tile: { ratio: "wide" }
  },
  {
    id: "checkmate-beats",
    group: "web",
    name: "Checkmate Beats",
    kicker: "Where Every Move Has a Rhythm",
    type: "Website",
    description:
      "A chess-meets-music website built with plain HTML and CSS. The page flows through a hero, a chess section, a music section with four audio cards, an about section and a footer.",
    highlights: [
      "Hand-written index.html and style.css, no frameworks.",
      "Music section with four audio cards.",
      "Sections for hero, chess, music, about and footer."
    ],
    stack: ["HTML", "CSS"],
    art: "checkmate",
    images: [], videos: [],
    tile: { ratio: "wide" }
  },
  {
    id: "cad-lab-record",
    group: "media",
    name: "CAD Lab Record",
    kicker: "2D engineering drawings in AutoCAD",
    type: "Lab record",
    description:
      "A laboratory record of eight 2D engineering drawings made in AutoCAD, compiled as a PDF record, with a DXF file for the final drawing — a dumbbell profile dimensioned with R22, R40, R30 and R32 arcs.",
    highlights: [
      "Eight 2D drawings drafted in AutoCAD.",
      "Compiled lab record in PDF.",
      "DXF export of the last drawing."
    ],
    stack: ["AutoCAD", "2D drafting", "DXF"],
    art: "cad",
    images: [], videos: [],
    tile: { ratio: "wide" }
  }
];

export const exploring = [
  "Artificial intelligence",
  "Machine learning",
  "Embedded systems & IoT",
  "Software development",
  "Web technologies",
  "Programming & problem solving"
];

/** Course-completion certificates shown in the Education section. Images live in /public/certificates. */
export const certificates = [
  { title: "Power BI for Beginners", issuer: "Simplilearn SkillUP · Microsoft course", date: "24 November 2026", image: "/certificates/power-bi-for-beginners.jpg" },
  { title: "Power BI Data Modelling Basics", issuer: "Simplilearn SkillUP · Microsoft course", date: "25 November 2026", image: "/certificates/power-bi-data-modelling-basics.jpg" }
];
