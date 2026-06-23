export const BRAND = {
  title: "TRINITY BOOTCAMP",
  subtitle: "3 Minds · 3 Days · One Future",
  dates: "10–12 July 2026",
  org: "NeoMinds Tech Hub",
};

export const PLACEHOLDERS = {
  scheduleTimes: "<<insert times>>",
  venue: "<<insert venue>>",
  platform: "<<insert platform>>",
  email: "<<insert email>>",
  phone: "<<insert phone>>",
  socials: "<<insert links>>",
  neomindsLogo: "<<upload>>",
  heroVideo: "<<url>>",
  webhook: "<<insert webhook>>",
  razorpayKey: "<<insert key>>",
};

export type Pillar = {
  day: number;
  date: string;
  mentor: string;
  tool: string;
  logoPlaceholder: string;
  outcome: string;
  duration: string;
  color: string;
  colorSoft: string;
  glowClass: string;
};

import openclawAsset from "@/assets/openclaw.png.asset.json";
import claudeAsset from "@/assets/claude.png.asset.json";
import geminiAsset from "@/assets/gemini.png.asset.json";

export const LOGOS = {
  openclaw: openclawAsset.url,
  claude: claudeAsset.url,
  gemini: geminiAsset.url,
};

export const PILLARS: (Pillar & { logo: string })[] = [
  {
    day: 1,
    date: "10 July",
    mentor: "Mubashir",
    tool: "OpenClaw",
    logoPlaceholder: "<<upload>>",
    logo: openclawAsset.url,
    outcome: "Build autonomous AI agents that act, not just answer.",
    duration: "Day 1 · 3 hours",
    color: "#FF4D4D",
    colorSoft: "#C13838",
    glowClass: "pillar-1-glow",
  },
  {
    day: 2,
    date: "11 July",
    mentor: "Ali Asgar",
    tool: "Claude AI",
    logoPlaceholder: "<<upload>>",
    logo: claudeAsset.url,
    outcome: "Master long-context reasoning and production-grade prompt design.",
    duration: "Day 2 · 3 hours",
    color: "#D97757",
    colorSoft: "#C15F3C",
    glowClass: "pillar-2-glow",
  },
  {
    day: 3,
    date: "12 July",
    mentor: "Abdul Khadar",
    tool: "Google Gemini",
    logoPlaceholder: "<<upload>>",
    logo: geminiAsset.url,
    outcome: "Ship multimodal workflows across text, vision and voice.",
    duration: "Day 3 · 3 hours",
    color: "#4285F4",
    colorSoft: "#8B5CF6",
    glowClass: "pillar-3-glow",
  },
];

export const PLANS = [
  {
    id: "individual" as const,
    name: "Individual",
    price: 299,
    blurb: "One seat. Three days. The full Trinity stack.",
    features: ["All 3 mentor sessions", "Hands-on labs", "Certificate of completion", "Recording access"],
  },
  {
    id: "team" as const,
    name: "Team of 4",
    price: 999,
    blurb: "Bring your squad. Learn together, ship together.",
    features: ["Everything in Individual", "4 seats — ₹250 / seat", "Private team channel", "Group project review"],
    bestValue: true,
  },
];

export type PlanId = (typeof PLANS)[number]["id"];
export type Mode = "online" | "offline";

export const CATEGORIES = ["Undergraduate", "Graduate", "Working Professional"] as const;
