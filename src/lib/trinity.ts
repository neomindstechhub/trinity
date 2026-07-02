export const BRAND = {
  title: "TRINITY BOOTCAMP",
  subtitle: "3 Minds · 3 Days · One Future",
  dates: "24–26 July 2026",
  org: "NeoMinds Tech Hub",
};

export const PLACEHOLDERS = {
  venue: "Moguls Court, Basheerbagh, Hyderabad",
  email: "support@neomindstechhub.com",
  phone: "+91 9515654804",
  socials: "neomindstechhub",
  neomindsLogo: "<<upload>>",
  heroVideo: "<<url>>",
  webhook: "<<insert webhook>>",
  razorpayKey: "<<insert key>>",
};

export const SESSIONS = {
  morning: { label: "Morning", time: "10:00 AM – 1:00 PM" },
  evening: { label: "Evening", time: "4:00 PM – 7:00 PM" },
} as const;

export type Pillar = {
  day: number;
  date: string;
  mentor: string;
  photo?: string;         // landscape — shown on md+ screens
  photoPortrait?: string; // portrait  — shown on mobile
  tool: string;
  logoPlaceholder: string;
  outcome: string;
  duration: string;
  color: string;
  colorSoft: string;
  glowClass: string;
};

export const LOGOS = {
  openclaw: "/openclaw.png",
  claude: "/claude.png",
  gemini: "/gemini.png",
};

export const PILLARS: (Pillar & { logo: string })[] = [
  {
    day: 1,
    date: "24 July",
    mentor: "Ali Asgar",
    photo: "/ali-asgar.png",              // landscape image for desktop
    photoPortrait: "/ali-asgar-portrait.png",
    tool: "Claude AI",
    logoPlaceholder: "<<upload>>",
    logo: "/claude.png",
    outcome: "Master long-context reasoning and production-grade prompt design.",
    duration: "Day 1 · 3 hours",
    color: "#D97757",
    colorSoft: "#C15F3C",
    glowClass: "pillar-2-glow",
  },
  {
    day: 2,
    date: "25 July",
    mentor: "Mubashir Mohiuddin",
    // photo: "/mubashir.png",   ← add your image to /public/ and uncomment
    tool: "OpenClaw",
    logoPlaceholder: "<<upload>>",
    logo: "/openclaw.png",
    outcome: "Build autonomous AI agents that act, not just answer.",
    duration: "Day 2 · 3 hours",
    color: "#FF4D4D",
    colorSoft: "#C13838",
    glowClass: "pillar-1-glow",
  },
  {
    day: 3,
    date: "26 July",
    mentor: "Abdul Khadar",
    photo: "/khadar.png",
    photoPortrait: "/khadar-potrait.png",
    tool: "Google Omni",
    logoPlaceholder: "<<upload>>",
    logo: "/gemini.png",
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
export type Session = keyof typeof SESSIONS;

export const CATEGORIES = ["Undergraduate", "Graduate", "Working Professional"] as const;
