// Facts for the profile, taken from the portfolio (portfolio/src/lib/content.ts) and the CV.
// Keep this honest: no invented roles, numbers or links.

export const projects = [
  {
    slug: "pmld", name: "PMLD", note: "rig PPE detection", image: "pdu-apd.jpg",
    summary: "A YOLO11 model I trained spots missing helmets, glasses, gloves and boots on rig CCTV, live in the browser.",
    stack: ["Next.js", "TypeScript", "YOLO11", "Python", "WebSockets"],
    url: "apdpdu.web.id", href: "https://apdpdu.web.id", part: "frontend + AI",
  },
  {
    slug: "verifin", name: "VERIFIN", note: "job-scam auditor", image: "verifin.jpg",
    summary: "Reads a job poster with OCR, checks the company's domain, and has an LLM flag the scam signs.",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Redis", "PaddleOCR"],
    url: "verifin.web.id", href: "https://verifin.web.id",
  },
  {
    slug: "hematai", name: "HematAI", note: "receipt in, ledger out", image: "hematify.jpg",
    summary: "Snap a receipt or a transfer screenshot and vision AI turns it into a validated transaction in under five seconds.",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Vercel AI SDK", "Auth.js"],
    url: "hematify-website.vercel.app", href: "https://hematify-website.vercel.app",
  },
  {
    slug: "kumpul", name: "KUMPUL", note: "won ICOM 2026", image: "kumpul.jpg",
    summary: "SMEs pool orders to reach supplier minimums, and sell leftover materials to waste banks.",
    stack: ["Next.js", "Express", "Drizzle", "Supabase", "Gemini"],
    url: "kumpul-fe.vercel.app", href: "https://kumpul-fe.vercel.app/",
  },
  {
    slug: "donggala", name: "Donggala Hub", note: "two villages", image: "donggala.jpg",
    summary: "Stories, weaving motifs, tour booking and a craft shop for Towale and Limboro in Central Sulawesi.",
    stack: ["Next.js", "GSAP", "Lenis", "Leaflet", "Supabase"],
    url: "donggala-hub.vercel.app", href: "https://donggala-hub.vercel.app",
  },
  {
    slug: "silab", name: "SILAB", note: "campus lab system", image: "silab.jpg",
    summary: "Room reservations, equipment borrowing and inventory for the department's laboratories.",
    stack: ["Next.js", "React Hook Form", "Zod", "Express", "Prisma"],
    url: "silab-tedi.vercel.app", href: "https://silab-tedi.vercel.app", part: "front end",
  },
]

export const stack = [
  ["Languages", ["TypeScript", "JavaScript", "Python", "PHP", "Kotlin", "Java", "SQL"]],
  ["Frontend", ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "GSAP", "Framer Motion", "Leaflet"]],
  ["Backend", ["Laravel", "FastAPI", "Express", "REST APIs", "WebSockets", "Auth.js"]],
  ["Data", ["PostgreSQL", "MySQL", "Redis", "Prisma", "Drizzle", "Supabase"]],
  ["AI & vision", ["YOLO11", "OpenCV", "PaddleOCR", "Vercel AI SDK", "Gemini API"]],
  ["Mobile", ["Android (Kotlin)", "React Native", "Expo"]],
  ["Testing", ["JUnit", "Selenium", "BDD / Gherkin"]],
  ["Design & tools", ["Figma", "Git", "Vercel", "Playwright"]],
]

export const awards = [
  {
    rank: "1st", title: "Dynamic Web Programming, Informatics Competition 2026",
    meta: "HMIF Universitas Ahmad Dahlan · Java-wide · Oct 2026", note: "with KUMPUL",
  },
  {
    rank: "1st", title: "National UI/UX Design Competition, Hology 8.0",
    meta: "FILKOM Universitas Brawijaya · national · Oct 2025", note: "with TeraCare",
  },
  {
    rank: "Finalist", title: "GEMASTIK XIX 2026, Software Development",
    meta: "Puspresnas · UGM contingent · national · 2026", note: "national finals",
  },
]

export const journey = [
  {
    year: "2024", note: "started at UGM", items: [
      { role: "D4 Software Engineering Technology", org: "Universitas Gadjah Mada", now: true },
      { role: "Member, UX GAMA", org: "Komunitas Mahasiswa TIK UGM (KOMATIK)" },
    ],
  },
  {
    year: "2025", note: "said yes a lot", items: [
      { role: "Member, Software R&D", org: "Komunitas Mahasiswa TIK UGM (KOMATIK)" },
      { role: "Staff, Talent & Interest", org: "ASSETS (Term 1)" },
      { role: "Head of PR & Publication", org: "LIGA TRPL" },
      { role: "Staff, Publication", org: "PIONIR Gadjah Mada 2025" },
      { role: "Staff, Event Division", org: "SERIES 2025" },
    ],
  },
  {
    year: "2026", note: "now", items: [
      { role: "Tech Development, UI/UX Mentor", org: "ASSETS (Term 2)", now: true },
      { role: "Hipster (UI/UX)", org: "GDG on Campus UGM", now: true },
      { role: "IT Staff, Website", org: "Gelanggang Expo UGM 2026" },
    ],
  },
]

export const contact = {
  line1: "got an internship, a project,",
  line2: "or a question? |say hi.",
  meta: "MATTHEWPRIANTARA99@GMAIL.COM  ·  YOGYAKARTA, ID",
  buttons: [["site", "PORTFOLIO ↗"], ["linkedin", "LINKEDIN ↗"], ["email", "EMAIL ↗"]],
}
