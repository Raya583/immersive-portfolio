/**
 * ── THE CLEAN PORTFOLIO (/work) ────────────────────────────────────────────
 * Small helpers and the few bits of copy that exist only on this version.
 * Everything about the projects, roles, awards and the personal story comes
 * from content/portfolio.ts, so the map site and this one cannot drift apart.
 */

export const slugOf = (title: string): string =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** The projects, in the order the page tells them. */
export const ORDER = ["DEXOVO", "RIMS", "FUTURX", "COGMU", "Crustfolio"] as const;

/**
 * Each project's own colour and the ink that sits on it. Taken from the
 * projects themselves, so the page is coloured by the work. RIMS takes the dark navy of
 * its own login screen. Every pair clears WCAG AA.
 */
export const ACCENTS: Record<string, { bg: string; ink: string }> = {
  DEXOVO: { bg: "#F7C928", ink: "#211514" },
  RIMS: { bg: "#14275E", ink: "#F3F6FF" },
  FUTURX: { bg: "#7FB2FF", ink: "#08162b" },
  COGMU: { bg: "#FF8FB1", ink: "#2a0a16" },
  Crustfolio: { bg: "#FF9F6B", ink: "#2e1204" },
};

export const accentFor = (title: string) =>
  ACCENTS[title] ?? { bg: "#F7C928", ink: "#211514" };

export const SITE = {
  name: "Yashwardhan Singh",
  initials: "Y",
  role: "Product Designer",
  headline: "I design data-rich interfaces, and build them.",
  lead:
    "I work in Figma and build in React, Next.js and TypeScript, so designs " +
    "are tested as working prototypes and handed off cleanly to engineers.",
  /** Finishes the sentence "Product designer who …" in the hero. */
  verbs: [
    "researches before he draws.",
    "prototypes in code.",
    "audits his own work.",
    "ships real products.",
  ],
  email: "yashrathore583@gmail.com",
  linkedin: "https://linkedin.com/in/yashwardhan-singh-15963b279",
  behance: "https://behance.net/rathoreyash",
  resumePdf: "/Yashwardhan-Singh-Resume.pdf",
  caseStudiesPdf: "/Yashwardhan-Singh-Case-Studies.pdf",
  portrait: "/images/me.jpg",
} as const;

/** The nav, in page order. `id` matches the section it scrolls to. */
export const NAV = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * The shorter version of the "Dreams" paragraph on the map site. The map site
 * also names a dream company; this version leaves that out on purpose, since
 * this is the one that gets sent with job applications.
 */
export const INSPIRATION =
  "I'm inspired by the design, technology and pop culture of South Korea and " +
  "Japan, and I dream of building experiences there someday.";

/**
 * How I work: three claims, each with the evidence behind it. Every number
 * here is from the case studies.
 */
export const PRINCIPLES: {
  title: string;
  body: string;
  detail: string;
}[] = [
  {
    title: "Start with the user",
    body: "Dexovo began as my own frustration as a player.",
    detail:
      "The dexes I used could tell me what a Pokémon was, but not what Brock would send out or which team to build in Emerald. Builder Dex exists because I wanted that answer, so every tool in it answers a question I actually had.",
  },
  {
    title: "Prototype in code",
    body: "Decisions get tested as working software.",
    detail:
      "Dexovo and RIMS are live software, not mockups: React front-ends over real data. That way an interaction is tested the way it will ship, and handed to engineers already proven.",
  },
  {
    title: "Measure my own work",
    body: "I audit what I make, and publish the numbers.",
    detail:
      "At 86 screens I audited my own Figma file and found 1,481 detached badges and 42 copy-pasted headers. I rebuilt it as 50 tokens and one 18-variant component, and Dexovo now loads from 18 requests instead of 1,025.",
  },
];

/** Mirrors the résumé, so the two always say the same thing. */
export const SKILL_GROUPS: { label: string; items: string[] }[] = [
  {
    label: "Design",
    items: [
      "Figma",
      "FigJam",
      "Information Architecture",
      "Interaction Design",
      "Wireframing",
      "Prototyping",
      "Design Systems & Tokens",
      "UX Research",
    ],
  },
  {
    label: "Front-end",
    items: [
      "HTML & CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Vite",
    ],
  },
  {
    label: "Backend & data",
    items: [
      "PostgreSQL (Supabase)",
      "Prisma",
      "REST APIs",
      "Role-based auth",
      "Cron jobs",
      "Recharts",
      "Excel import/export",
    ],
  },
  {
    label: "Tools",
    items: ["Git/GitHub", "Vercel", "Claude", "Claude Code", "Google AI Studio"],
  },
];
