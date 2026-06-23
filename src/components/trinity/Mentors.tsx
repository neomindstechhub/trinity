import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { type MouseEvent, useRef } from "react";
import { PILLARS, type Pillar } from "@/lib/trinity";

function MentorCard({ p, i }: { p: Pillar; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-50, 50], [8, -8]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-50, 50], [-8, 8]), { stiffness: 120, damping: 14 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: i * 0.12 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="group relative h-full rounded-2xl glass-strong luminous-border p-7"
      >
        {/* accent glow */}
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), ${p.color}22, transparent 50%)`,
          }}
        />

        <div className="flex items-start justify-between">
          <div>
            <div className="text-[10px] tracking-[0.25em] text-mist">DAY {p.day} · {p.date}</div>
            <div className="mt-2 font-display text-2xl font-semibold text-white">{p.mentor}</div>
          </div>
          <div
            className="grid h-10 w-10 place-items-center rounded-lg glass text-[10px] text-mist"
            title={p.logoPlaceholder}
          >
            LOGO
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: p.color, boxShadow: `0 0 14px ${p.color}` }}
          />
          <span className="font-display text-lg text-silver">{p.tool}</span>
        </div>

        <p className="mt-4 text-[14px] leading-relaxed text-mist">{p.outcome}</p>

        <div className="mt-7 flex items-center justify-between border-t border-white/5 pt-4">
          <span className="text-[12px] text-mist">{p.duration}</span>
          <span className="text-[12px] text-silver">Hands-on lab</span>
        </div>

        {/* edge glow */}
        <div
          className="pointer-events-none absolute -bottom-px left-6 right-6 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${p.color}88, transparent)` }}
        />
      </motion.div>
    </motion.div>
  );
}

export function Mentors() {
  return (
    <section id="trinity" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="THE TRINITY" title="Three minds. One convergence." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <MentorCard key={p.tool} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      <div className="text-[11px] tracking-[0.3em] text-mist">{eyebrow}</div>
      <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-gradient-silver">{title}</h2>
      {sub ? <p className="mt-4 text-[15px] text-mist">{sub}</p> : null}
      <div className="hairline mt-6 w-24" />
    </div>
  );
}
