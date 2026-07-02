import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { SlideToConfirm } from "./SlideToConfirm";

// ─── Colors ──────────────────────────────────────────────────────────────────
const C1 = "#D97757"; // Claude AI  — orange
const C2 = "#FF4D4D"; // OpenClaw   — red
const C3 = "#4285F4"; // Google Omni— blue

// ─── Curriculum lines ────────────────────────────────────────────────────────
type Line = {
  text: string;
  color?: string;
  dim?: boolean;
  bold?: boolean;
  size?: "xs" | "sm" | "base" | "lg";
  spacer?: boolean;
  prefix?: string;
  prefixColor?: string;
};

const LINES: Line[] = [
  { text: "Day 1  ·  Claude AI",           color: C1, bold: true, size: "lg" },
  { text: "Think Deeper. Build Smarter.",   dim: true,             size: "xs" },
  { text: "Prompt Engineering",  color: "#d0d0d0", prefix: "▸", prefixColor: C1 },
  { text: "MCP & Tool Calling",  color: "#d0d0d0", prefix: "▸", prefixColor: C1 },
  { text: "AI Agents",           color: "#d0d0d0", prefix: "▸", prefixColor: C1 },
  { text: "Memory Systems",      color: "#d0d0d0", prefix: "▸", prefixColor: C1 },
  { text: "Workflow Automation",  color: "#d0d0d0", prefix: "▸", prefixColor: C1 },
  { text: "Artifacts & Live Apps",color: "#d0d0d0", prefix: "▸", prefixColor: C1 },
  { text: "", spacer: true },

  { text: "Day 2  ·  OpenClaw",            color: C2, bold: true, size: "lg" },
  { text: "Open Models. Real Control.",     dim: true,             size: "xs" },
  { text: "Open Source LLMs",    color: "#d0d0d0", prefix: "▸", prefixColor: C2 },
  { text: "Local AI Deployment", color: "#d0d0d0", prefix: "▸", prefixColor: C2 },
  { text: "Model Fine-Tuning",   color: "#d0d0d0", prefix: "▸", prefixColor: C2 },
  { text: "Self-Hosted AI",      color: "#d0d0d0", prefix: "▸", prefixColor: C2 },
  { text: "Privacy-First AI",    color: "#d0d0d0", prefix: "▸", prefixColor: C2 },
  { text: "Plugin Extensions",   color: "#d0d0d0", prefix: "▸", prefixColor: C2 },
  { text: "", spacer: true },

  { text: "Day 3  ·  Google Omni",         color: C3, bold: true, size: "lg" },
  { text: "See Everything. Build Anything.",dim: true,             size: "xs" },
  { text: "Multimodal AI",       color: "#d0d0d0", prefix: "▸", prefixColor: C3 },
  { text: "Gemini API",          color: "#d0d0d0", prefix: "▸", prefixColor: C3 },
  { text: "Vision & Video AI",   color: "#d0d0d0", prefix: "▸", prefixColor: C3 },
  { text: "Audio Processing",    color: "#d0d0d0", prefix: "▸", prefixColor: C3 },
  { text: "Enterprise AI Apps",  color: "#d0d0d0", prefix: "▸", prefixColor: C3 },
  { text: "Omni Prompting",      color: "#d0d0d0", prefix: "▸", prefixColor: C3 },
  { text: "", spacer: true },

  { text: "You walk out with",   color: "#f4f4f0", bold: true, size: "base" },
  { text: "Production-Ready AI Skills", color: "#888", prefix: "✦" },
  { text: "Real Projects in Portfolio", color: "#888", prefix: "✦" },
  { text: "Certificate of Mastery",     color: "#888", prefix: "✦" },
  { text: "Lifetime Community Access",  color: "#888", prefix: "✦" },
];

const SIZE: Record<string, string> = {
  xs: "text-xs", sm: "text-sm", base: "text-base", lg: "text-lg",
};

// ─── Sequential Typer ────────────────────────────────────────────────────────
function SequentialTyper({ pageLoading }: { pageLoading?: boolean }) {
  const [revealed, setRevealed] = useState(-1);
  const [current,  setCurrent]  = useState("");
  const [started,  setStarted]  = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef    = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (pageLoading) return;

    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect(); } },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [pageLoading]);

  useEffect(() => {
    if (!cursorRef.current) return;
    gsap.set(cursorRef.current, { opacity: 1 });
    const t = gsap.to(cursorRef.current, { opacity: 0, duration: 0.5, repeat: -1, yoyo: true, ease: "power2.inOut" });
    return () => { t.kill(); };
  }, []);

  useEffect(() => {
    if (!started) return;
    const active = revealed + 1;
    if (active >= LINES.length) return;

    const line = LINES[active];
    let timer: ReturnType<typeof setTimeout>;

    if (line.spacer) {
      timer = setTimeout(() => { setRevealed(active); setCurrent(""); }, 100);
    } else if (current.length < line.text.length) {
      const speed = line.bold ? 36 : line.dim ? 26 : 30;
      timer = setTimeout(() => setCurrent(line.text.slice(0, current.length + 1)), speed);
    } else {
      timer = setTimeout(() => { setRevealed(active); setCurrent(""); }, line.bold ? 90 : 35);
    }
    return () => clearTimeout(timer);
  }, [started, revealed, current]);

  const active = revealed + 1;

  return (
    <div ref={containerRef} className="font-mono leading-[1.75] space-y-px">
      {LINES.map((line, i) => {
        const isRevealed = i <= revealed;
        const isActive   = i === active;
        if (!isRevealed && !isActive) return null;

        const text = isActive ? current : line.text;
        if (line.spacer) return <div key={i} className="h-2.5" />;

        const sz = SIZE[line.size ?? "sm"];

        return (
          <div
            key={i}
            className={`flex items-baseline gap-2 ${sz} ${line.bold ? "font-semibold tracking-wide" : "font-normal"}`}
          >
            {line.prefix && (
              <span className="flex-shrink-0 text-xs select-none w-3 text-center"
                    style={{ color: line.prefixColor ?? "#555", opacity: 0.9 }}>
                {line.prefix}
              </span>
            )}
            <span style={{ color: line.dim ? "#3a3a3a" : (line.color ?? "#d0d0d0") }}>
              {text}
            </span>
            {isActive && (
              <span
                ref={cursorRef}
                className="inline-block w-[2px] h-[0.9em] align-middle flex-shrink-0"
                style={{ background: C1, borderRadius: 1 }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export function VideoSection({ pageLoading }: { pageLoading?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <section className="relative w-full bg-black overflow-hidden py-28 px-4 sm:px-6">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-48 -left-48 w-[560px] h-[560px] rounded-full opacity-[0.18]"
           style={{ background: "radial-gradient(circle, #D97757 0%, transparent 65%)", filter: "blur(90px)" }} />
      <div className="pointer-events-none absolute -bottom-48 -right-24 w-[480px] h-[480px] rounded-full opacity-[0.14]"
           style={{ background: "radial-gradient(circle, #4285F4 0%, transparent 65%)", filter: "blur(90px)" }} />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] opacity-[0.06]"
           style={{ background: "radial-gradient(ellipse, #FF4D4D 0%, transparent 70%)", filter: "blur(60px)" }} />

      <div className="relative mx-auto max-w-7xl">

        {/* ── Section Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-20 text-center"
        >
          <span
            className="inline-block text-[11px] uppercase tracking-[0.32em] font-semibold mb-5 px-5 py-2 rounded-full"
            style={{ color: C1, background: "rgba(217,119,87,0.07)", border: "1px solid rgba(217,119,87,0.18)" }}
          >
            3 Days · 3 Minds · One Future
          </span>

          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight"
            style={{ fontFamily: "var(--font-display)", color: "#f4f4f0" }}
          >
            What You'll{" "}
            <span style={{
              background: `linear-gradient(100deg, ${C1} 0%, ${C2} 45%, ${C3} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Master
            </span>
          </h2>

          <p className="mt-5 text-[15px] text-[#666] max-w-lg mx-auto leading-relaxed">
            Agentic AI → Open-Source LLMs → Multimodal Vision.
            A complete modern AI engineering foundation in 72 hours.
          </p>
        </motion.div>

        {/* ── Two-column body ── */}
        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-14 xl:gap-20">

          {/* LEFT — Terminal */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex-1 w-full min-w-0"
          >
            <div
              className="rounded-2xl overflow-hidden h-full"
              style={{
                background: "#060606",
                border: "1px solid rgba(255,255,255,0.07)",
                boxShadow: "0 0 0 1px rgba(255,255,255,0.025) inset, 0 32px 80px rgba(0,0,0,0.8), 0 0 40px rgba(217,119,87,0.05)",
              }}
            >
              {/* Title bar */}
              <div
                className="flex items-center gap-2 px-4 py-3 border-b select-none"
                style={{ borderColor: "rgba(255,255,255,0.05)", background: "rgba(255,255,255,0.015)" }}
              >
                <span className="w-[10px] h-[10px] rounded-full" style={{ background: C2, opacity: 0.85 }} />
                <span className="w-[10px] h-[10px] rounded-full" style={{ background: C1, opacity: 0.85 }} />
                <span className="w-[10px] h-[10px] rounded-full" style={{ background: C3, opacity: 0.85 }} />
                <span className="ml-4 text-[10px] text-[#2e2e2e] tracking-[0.22em] uppercase font-mono">
                  trinity-curriculum.sh
                </span>
              </div>

              {/* Body */}
              <div className="px-5 sm:px-6 py-5 min-h-[480px]">
                {/* Shell prompt */}
                <p className="font-mono text-[11px] mb-4 select-none leading-none">
                  <span style={{ color: C1 }}>~/trinity</span>
                  <span style={{ color: "#3a3a3a" }}> $ </span>
                  <span style={{ color: "#2e2e2e" }}>run bootcamp --days 3 --output skills</span>
                </p>
                <SequentialTyper pageLoading={pageLoading} />
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Phone video + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex-shrink-0 flex flex-col items-center w-full lg:w-auto gap-0"
          >
            {/* Phone wrapper — badges overflow via padding (hidden on mobile to prevent clipping) */}
            <div className="relative" style={{ paddingLeft: "clamp(0px, 10vw, 88px)", paddingRight: "clamp(0px, 10vw, 80px)" }}>

              {/* Cycling glow behind phone */}
              <motion.div
                className="absolute rounded-[48px] -z-10"
                style={{ inset: -24 }}
                animate={{
                  boxShadow: [
                    `0 0 50px 16px ${C1}22, 0 0 100px 30px ${C3}14`,
                    `0 0 70px 20px ${C2}26, 0 0 120px 40px ${C1}10`,
                    `0 0 50px 16px ${C3}22, 0 0 100px 30px ${C2}14`,
                    `0 0 50px 16px ${C1}22, 0 0 100px 30px ${C3}14`,
                  ],
                }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Phone frame */}
              <div
                className="relative overflow-hidden"
                style={{
                  width: "clamp(220px, 70vw, 360px)",
                  aspectRatio: "9 / 16",
                  borderRadius: "40px",
                  background: "#050505",
                  border: "1.5px solid rgba(255,255,255,0.13)",
                  boxShadow:
                    "0 0 0 1px rgba(255,255,255,0.05) inset," +
                    "0 40px 100px rgba(0,0,0,0.95)," +
                    "0 8px 30px rgba(0,0,0,0.6)",
                }}
              >
                {/* Notch */}
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 z-20"
                  style={{ width: 86, height: 26, background: "#050505", borderRadius: "0 0 18px 18px" }}
                />

                {/* Side buttons */}
                <div className="absolute right-0 top-[27%] w-[3px] h-10 rounded-l-full" style={{ background: "rgba(255,255,255,0.07)" }} />
                <div className="absolute left-0 top-[21%] w-[3px] h-7  rounded-r-full" style={{ background: "rgba(255,255,255,0.07)" }} />
                <div className="absolute left-0 top-[31%] w-[3px] h-7  rounded-r-full" style={{ background: "rgba(255,255,255,0.07)" }} />

                {/* Video */}
                <video
                  ref={videoRef}
                  src="/AI JOB KHALEGA FINALE.mp4"
                  autoPlay loop muted playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Sound toggle button */}
                <button
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute video" : "Mute video"}
                  className="absolute bottom-6 right-4 z-30 flex items-center justify-center rounded-full transition-all duration-200 hover:scale-110 active:scale-95"
                  style={{
                    width: 36,
                    height: 36,
                    background: "rgba(0,0,0,0.65)",
                    border: `1px solid ${muted ? "rgba(255,255,255,0.15)" : C1 + "80"}`,
                    backdropFilter: "blur(12px)",
                    boxShadow: muted ? "none" : `0 0 12px ${C1}50`,
                  }}
                >
                  {muted ? (
                    /* Speaker off */
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  ) : (
                    /* Speaker on */
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C1} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  )}
                </button>

                {/* Inner edge vignette */}
                <div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{ borderRadius: "40px", boxShadow: "inset 0 0 48px rgba(0,0,0,0.45)" }}
                />
              </div>

              {/* ── Floating day badges — hidden on mobile (<sm) to prevent overflow ── */}
              {/* Day 1 — top left */}
              <motion.div
                initial={{ opacity: 0, scale: 0.72, x: 10 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.55, duration: 0.5, ease: "backOut" }}
                className="hidden sm:block"
                style={{ position: "absolute", top: "9%", left: 0 }}
              >
                <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>
                  <BadgeFloat color={C1} label="Claude AI"   sub="Day 1" />
                </motion.div>
              </motion.div>

              {/* Day 2 — middle left */}
              <motion.div
                initial={{ opacity: 0, scale: 0.72, x: 10 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.5, ease: "backOut" }}
                className="hidden sm:block"
                style={{ position: "absolute", top: "46%", left: 0 }}
              >
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}>
                  <BadgeFloat color={C2} label="OpenClaw"    sub="Day 2" />
                </motion.div>
              </motion.div>

              {/* Day 3 — bottom right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.72, x: -10 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.05, duration: 0.5, ease: "backOut" }}
                className="hidden sm:block"
                style={{ position: "absolute", bottom: "14%", right: 0 }}
              >
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}>
                  <BadgeFloat color={C3} label="Google Omni" sub="Day 3" />
                </motion.div>
              </motion.div>
            </div>

            {/* ── Connector + CTA below phone ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex flex-col items-center"
              style={{ width: "clamp(220px, 70vw, 360px)" }}
            >
              {/* Connector line + dot */}
              <div className="flex flex-col items-center gap-0 mb-4">
                <div className="w-px h-6" style={{ background: `linear-gradient(to bottom, rgba(217,119,87,0.6), rgba(217,119,87,0.15))` }} />
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: C1, boxShadow: `0 0 6px ${C1}` }} />
              </div>

              {/* Label */}
              <p className="text-[10px] uppercase tracking-[0.28em] font-semibold mb-3 text-center" style={{ color: "#3a3a3a" }}>
                Limited seats · 24–26 July 2026
              </p>

              {/* Slide button — full phone width */}
              <SlideToConfirm
                text="Slide to Reserve Your Seat"
                successText="✓ Taking you there…"
                height={54}
                onConfirm={() => {
                  setTimeout(() => {
                    document.getElementById("register")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }, 600);
                }}
              />

            </motion.div>

          </motion.div>
        </div>

        {/* ── Caption ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-14 flex flex-col items-center gap-3"
        >
          <div className="flex items-center gap-2">
            <span className="w-4 h-px" style={{ background: `linear-gradient(to right, transparent, ${C1})` }} />
            <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-[#2e2e2e]">
              Trinity Bootcamp · 24–26 July 2026 · NeoMinds Tech Hub
            </span>
            <span className="w-4 h-px" style={{ background: `linear-gradient(to left, transparent, ${C3})` }} />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

// ─── Floating badge ──────────────────────────────────────────────────────────
function BadgeFloat({ color, label, sub }: { color: string; label: string; sub: string }) {
  return (
    <div
      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl whitespace-nowrap"
      style={{
        background: "rgba(6,6,6,0.88)",
        border: `1px solid ${color}35`,
        backdropFilter: "blur(20px)",
        boxShadow: `0 6px 24px rgba(0,0,0,0.55), 0 0 14px ${color}20`,
      }}
    >
      <span
        className="w-2 h-2 rounded-full flex-shrink-0"
        style={{ background: color, boxShadow: `0 0 7px ${color}` }}
      />
      <div>
        <div className="text-[11px] font-semibold leading-none mb-0.5" style={{ color }}>
          {label}
        </div>
        <div className="text-[9px] font-mono uppercase tracking-widest" style={{ color: "#3a3a3a" }}>
          {sub}
        </div>
      </div>
    </div>
  );
}
