import { motion } from "framer-motion";

/* ─── Section header (kept for reuse by Pricing etc.) ─────────────────────── */
export function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      <div className="text-[11px] tracking-[0.3em] text-mist">{eyebrow}</div>
      <h2 className="mt-4 font-display text-3xl font-semibold text-gradient-silver sm:text-4xl lg:text-5xl">{title}</h2>
      {sub ? <p className="mt-4 text-[14px] text-mist sm:text-[15px]">{sub}</p> : null}
      <div className="hairline mt-6 w-24" />
    </div>
  );
}

/* ─── Data ─────────────────────────────────────────────────────────────────── */
type Mentor = {
  id: string;
  initials: string;
  name: string;
  image?: string;
  designations: string[];
  topic: string;
  topicTheme: string;
  day: string;
  date: string;
  color: string;
  gradient: string;
};

const MENTORS: Mentor[] = [
  {
    id: "ali",
    initials: "AA",
    name: "Ali Asgar",
    image: "/asgar.png",
    designations: ["Lead AI Engineer", "dotcomweavers", "Product Lead · mindspace.ai"],
    topic: "Claude AI",
    topicTheme: "Think Deeper. Build Smarter.",
    day: "Day 1",
    date: "24 July 2026",
    color: "#D97757",
    gradient: "linear-gradient(135deg, #D97757 0%, #c96a43 100%)",
  },
  {
    id: "mubashir",
    initials: "MM",
    name: "Mubashir Mohiuddin",
    image: "/mubasshir mohi.png",
    designations: ["Founder", "makebit.tech", "AI Engineer & Trainer"],
    topic: "OpenClaw",
    topicTheme: "Open Models. Real Control.",
    day: "Day 2",
    date: "25 July 2026",
    color: "#FF4D4D",
    gradient: "linear-gradient(135deg, #FF4D4D 0%, #c93030 100%)",
  },
  {
    id: "khadar",
    initials: "AK",
    name: "Abdul Khadar",
    image: "/khadar.png",
    designations: ["Co-Founder", "NeoMinds Tech Hub", "Google AI Specialist"],
    topic: "Google Omni",
    topicTheme: "See Everything. Build Anything.",
    day: "Day 3",
    date: "26 July 2026",
    color: "#4285F4",
    gradient: "linear-gradient(135deg, #4285F4 0%, #2563c9 100%)",
  },
];

/* ─── Card ──────────────────────────────────────────────────────────────────── */
function MentorCard({ mentor, index }: { mentor: Mentor; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
      className="relative flex flex-col"
      style={{
        background: "rgba(8,8,8,0.9)",
        border: `1px solid rgba(255,255,255,0.07)`,
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
      }}
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, transparent 0%, ${mentor.color} 50%, transparent 100%)` }}
      />

      {/* Subtle radial glow top-center */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 opacity-[0.12]"
        style={{
          background: `radial-gradient(circle, ${mentor.color} 0%, transparent 70%)`,
          filter: "blur(24px)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-8 py-10 text-center gap-0">

        {/* ── Avatar circle ── */}
        <div className="relative mb-7" style={{ width: 160, height: 160 }}>
          {/* Pulsing outer ring */}
          <motion.div
            className="absolute rounded-full"
            style={{
              inset: -6,
              border: `1.5px solid ${mentor.color}35`,
              borderRadius: "50%",
            }}
            animate={{ scale: [1, 1.04, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Static glow ring */}
          <div
            className="absolute rounded-full"
            style={{
              inset: -3,
              border: `1px solid ${mentor.color}25`,
              borderRadius: "50%",
              boxShadow: `0 0 28px ${mentor.color}35`,
            }}
          />
          {/* Circle */}
          <div
            className="relative w-full h-full rounded-full overflow-hidden"
            style={{
              background: mentor.gradient,
              boxShadow: `0 12px 40px ${mentor.color}50, 0 4px 16px rgba(0,0,0,0.5)`,
            }}
          >
            {mentor.image ? (
              <img
                src={mentor.image}
                alt={mentor.name}
                className="w-full h-full object-cover object-center"
                style={{ objectPosition: "center 10%" }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span
                  className="font-black text-white select-none"
                  style={{
                    fontSize: 52,
                    fontFamily: "var(--font-display)",
                    letterSpacing: "-0.02em",
                    textShadow: "0 2px 12px rgba(0,0,0,0.4)",
                  }}
                >
                  {mentor.initials}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ── Name ── */}
        <h3
          className="font-bold text-white leading-tight"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(17px, 2vw, 22px)",
          }}
        >
          {mentor.name}
        </h3>

        {/* ── Designations ── */}
        <div className="mt-3 space-y-0.5">
          {mentor.designations.map((d, i) => (
            <p
              key={i}
              className="text-[12px] leading-relaxed"
              style={{ color: i === 0 ? mentor.color : i === 1 ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.35)" }}
            >
              {d}
            </p>
          ))}
        </div>

        {/* ── Divider ── */}
        <div
          className="my-6 w-full h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${mentor.color}30, transparent)` }}
        />

        {/* ── Topic badge ── */}
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-2"
          style={{
            background: `${mentor.color}12`,
            border: `1px solid ${mentor.color}35`,
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full flex-shrink-0"
            style={{ background: mentor.color, boxShadow: `0 0 6px ${mentor.color}` }}
          />
          <span
            className="text-[11px] font-bold tracking-[0.18em] uppercase"
            style={{ color: mentor.color }}
          >
            {mentor.topic}
          </span>
        </div>

        <p className="text-[11px] text-[#444] italic mb-6">
          "{mentor.topicTheme}"
        </p>

        {/* ── Day + Date ── */}
        <div
          className="w-full flex items-center justify-between rounded-xl px-4 py-3"
          style={{
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div className="flex items-center gap-2">
            <div
              className="flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-black"
              style={{ background: mentor.color, color: "#fff" }}
            >
              {index + 1}
            </div>
            <span className="text-[11px] font-semibold text-white/60 uppercase tracking-wider">
              {mentor.day}
            </span>
          </div>
          <span className="text-[11px] font-mono text-white/35">
            {mentor.date}
          </span>
        </div>

      </div>

      {/* Inset border glow on hover (handled via boxShadow override) */}
      <motion.div
        className="absolute inset-0 rounded-[24px] pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{ boxShadow: `inset 0 0 0 1px ${mentor.color}30` }}
      />
    </motion.div>
  );
}

/* ─── Mentors Section ──────────────────────────────────────────────────────── */
export function Mentors() {
  return (
    <section id="trinity" className="relative w-full bg-black py-24 px-4 sm:px-6 overflow-hidden">

      {/* Background ambient */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[320px] opacity-[0.08]"
        style={{ background: "radial-gradient(ellipse, #D97757 0%, transparent 70%)", filter: "blur(90px)" }}
      />

      <div className="relative mx-auto max-w-6xl">

        {/* ── Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16 text-center"
        >
          <span
            className="inline-block text-[11px] uppercase tracking-[0.32em] font-semibold mb-5 px-5 py-2 rounded-full"
            style={{ color: "#D97757", background: "rgba(217,119,87,0.07)", border: "1px solid rgba(217,119,87,0.18)" }}
          >
            The Minds Behind Trinity
          </span>

          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight"
            style={{ fontFamily: "var(--font-display)", color: "#f4f4f0" }}
          >
            Meet Your{" "}
            <span style={{
              background: "linear-gradient(100deg, #D97757 0%, #FF4D4D 45%, #4285F4 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Mentors
            </span>
          </h2>

          <p className="mt-5 text-[15px] text-[#555] max-w-lg mx-auto leading-relaxed">
            Three builders. Three domains. One bootcamp that bridges them all.
          </p>
        </motion.div>

        {/* ── Cards grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MENTORS.map((mentor, i) => (
            <MentorCard key={mentor.id} mentor={mentor} index={i} />
          ))}
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-14 text-center"
        >
          <a
            href="#register"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-[13px] font-semibold text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{
              background: "linear-gradient(135deg, #D97757 0%, #FF4D4D 100%)",
              boxShadow: "0 4px 24px rgba(217,119,87,0.35)",
            }}
          >
            Reserve Your Seat →
          </a>
        </motion.div>

      </div>
    </section>
  );
}
