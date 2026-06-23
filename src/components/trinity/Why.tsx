import { motion } from "framer-motion";
import { SectionHeader } from "./Mentors";

const BENEFITS = [
  { t: "Practical AI Skills", d: "Skip theory. Build real workflows with the tools shipping in production today." },
  { t: "Hands-On Labs", d: "Every session ends with something you've built, not just notes you've taken." },
  { t: "Career-Ready Output", d: "Walk away with portfolio artifacts and a deployable mini-project." },
  { t: "Mentor Access", d: "Three operators with shipping experience — not slide-decks-only educators." },
];

const STATS = [
  { n: "3", l: "AI Stacks" },
  { n: "9h", l: "Live Build Time" },
  { n: "1", l: "Capstone Project" },
];

const AUDIENCE = ["Undergraduates", "Graduates", "Working Professionals"];

export function Why() {
  return (
    <section id="why" className="relative px-6 py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px hairline" />
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="WHY TRINITY"
          title="The fastest way from curious to capable."
          sub="A focused three-day arc that compresses months of trial-and-error into one weekend of guided building."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {BENEFITS.map((b, i) => (
            <motion.div
              key={b.t}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass rounded-xl p-6 luminous-border"
            >
              <div className="font-display text-lg text-white">{b.t}</div>
              <p className="mt-2 text-[14px] text-mist">{b.d}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid gap-6 rounded-2xl glass-strong p-8 sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.l} className="text-center sm:text-left">
              <div className="font-display text-5xl font-semibold text-gradient-silver">{s.n}</div>
              <div className="mt-1 text-[12px] tracking-[0.2em] text-mist">{s.l.toUpperCase()}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="text-[11px] tracking-[0.25em] text-mist">BUILT FOR</span>
          {AUDIENCE.map((a) => (
            <span key={a} className="rounded-full glass px-3.5 py-1.5 text-[12.5px] text-silver">
              {a}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
