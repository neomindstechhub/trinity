import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { type MouseEvent, useRef } from "react";
import { SectionHeader } from "./Mentors";

const BENEFITS = [
  { t: "Practical AI Skills", d: "Skip theory. Build real workflows with the tools shipping in production today.",      pillar: 1, color: "#FF4D4D" },
  { t: "Hands-On Labs",       d: "Every session ends with something you've built, not just notes you've taken.",       pillar: 2, color: "#D97757" },
  { t: "Career-Ready Output", d: "Walk away with portfolio artifacts and a deployable mini-project.",                   pillar: 3, color: "#4285F4" },
  { t: "Mentor Access",       d: "Three operators with shipping experience — not slide-decks-only educators.",          pillar: 1, color: "#FF4D4D" },
];

const STATS = [
  { n: "3",  l: "AI Stacks" },
  { n: "9h", l: "Live Build Time" },
  { n: "1",  l: "Capstone Project" },
];

const AUDIENCE = ["Undergraduates", "Graduates", "Working Professionals"];

function BenefitCard({ b, i }: { b: typeof BENEFITS[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-40, 40], [5, -5]), { stiffness: 120, damping: 16 });
  const ry = useSpring(useTransform(mx, [-40, 40], [-5, 5]), { stiffness: 120, damping: 16 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };
  const handleLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: i * 0.08 }}
      style={{ perspective: 900 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={`group relative h-full rounded-xl glass-strong luminous-border pillar-border-${b.pillar} p-5 sm:p-6`}
      >
        {/* Pillar-coloured radial hover glow */}
        <div
          className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(300px circle at 50% 30%, ${b.color}1A, transparent 65%)` }}
        />

        {/* Pillar dot */}
        <div className="mb-3 flex items-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: b.color, boxShadow: `0 0 8px ${b.color}` }}
          />
        </div>

        <div className="font-display text-base font-semibold text-white sm:text-lg">{b.t}</div>
        <p className="mt-2 text-[13px] leading-relaxed text-mist sm:text-[14px]">{b.d}</p>

        {/* Bottom edge glow */}
        <div
          className="pointer-events-none absolute -bottom-px left-5 right-5 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${b.color}66, transparent)` }}
        />
      </motion.div>
    </motion.div>
  );
}

export function Why() {
  return (
    <section id="why" className="relative px-4 py-16 sm:px-6 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px hairline" />
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="WHY TRINITY"
          title="The fastest way from curious to capable."
          sub="A focused three-day arc that compresses months of trial-and-error into one weekend of guided building."
        />

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2">
          {BENEFITS.map((b, i) => (
            <BenefitCard key={b.t} b={b} i={i} />
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 grid gap-6 rounded-2xl glass-strong luminous-border p-6 sm:mt-16 sm:grid-cols-3 sm:p-8"
        >
          {STATS.map((s, i) => {
            const colors = ["#FF4D4D", "#D97757", "#4285F4"];
            return (
              <div key={s.l} className={`text-center sm:text-left ${i < STATS.length - 1 ? "border-b border-white/5 pb-5 sm:border-b-0 sm:pb-0" : ""}`}>
                <div
                  className="font-display text-4xl font-semibold sm:text-5xl"
                  style={{ color: colors[i] }}
                >
                  {s.n}
                </div>
                <div className="mt-1 text-[11px] tracking-[0.22em] text-mist sm:text-[12px]">{s.l.toUpperCase()}</div>
              </div>
            );
          })}
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
          <span className="text-[11px] tracking-[0.25em] text-mist">BUILT FOR</span>
          {AUDIENCE.map((a) => (
            <span key={a} className="rounded-full glass px-3.5 py-1.5 text-[12px] text-silver transition-colors hover:text-white sm:text-[12.5px]">
              {a}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
