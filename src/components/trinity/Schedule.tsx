import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { type MouseEvent } from "react";
import { PILLARS, SESSIONS, PLACEHOLDERS } from "@/lib/trinity";
import { SectionHeader } from "./Mentors";
import type { Session } from "@/lib/trinity";

function DayCard({ p, i, session }: { p: (typeof PILLARS)[number]; i: number; session: Session }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-50, 50], [7, -7]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-50, 50], [-7, 7]), { stiffness: 120, damping: 14 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };
  const handleLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: i * 0.08 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={`group relative h-full rounded-2xl glass-strong luminous-border pillar-border-${p.day} p-5 sm:p-6`}
      >
        {/* Pillar-colour radial glow */}
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(350px circle at 50% 30%, ${p.color}18, transparent 60%)`,
          }}
        />

        <div className="flex items-baseline justify-between gap-2">
          <div>
            <div className="text-[10px] tracking-[0.25em] text-mist">DAY {p.day}</div>
            <div className="mt-1 font-display text-2xl text-white sm:text-3xl">{p.date}</div>
            <div className="text-[12px] text-mist">2026</div>
          </div>
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ background: p.color, boxShadow: `0 0 14px ${p.color}` }}
          />
        </div>

        <div className="mt-5 space-y-0.5 text-[13px] text-mist sm:mt-6">
          <Row k="Mentor" v={p.mentor} />
          <Row k="Tool"   v={p.tool} />
          <Row k="Time"   v={SESSIONS[session].time} color={p.color} />
          <Row k="Venue"  v={PLACEHOLDERS.venue} />
        </div>

        {/* Bottom edge glow in pillar colour */}
        <div
          className="pointer-events-none absolute -bottom-px left-6 right-6 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${p.color}66, transparent)` }}
        />
      </motion.div>
    </motion.div>
  );
}

export function Schedule() {
  const [session, setSession] = useState<Session>("morning");
  return (
    <section id="schedule" className="relative px-4 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="FORMAT & SCHEDULE"
          title="Three days. Three hours each. Hybrid mode."
          sub="Attend online via Google Meet or in-person at our Hyderabad venue — your choice, every day."
        />

        {/* Session toggle */}
        <div className="mt-8 inline-flex rounded-full glass p-1 sm:mt-10">
          {(Object.keys(SESSIONS) as Session[]).map((s) => (
            <button
              key={s}
              onClick={() => setSession(s)}
              className={`relative rounded-full px-4 py-2 text-[12px] font-medium transition-colors sm:px-5 sm:text-[13px] ${
                session === s ? "text-black" : "text-mist hover:text-white"
              }`}
            >
              {session === s && (
                <motion.span
                  layoutId="session-pill"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                />
              )}
              <span className="relative">
                {SESSIONS[s].label} · {SESSIONS[s].time}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <DayCard key={p.day} p={p} i={i} session={session} />
          ))}
        </div>

        {/* Hybrid info strip */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl glass p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
              </svg>
            </span>
            <div>
              <div className="text-[12px] font-semibold text-white">Online</div>
              <div className="text-[11px] text-mist">Google Meet — join from anywhere</div>
            </div>
          </div>
          <div className="hidden h-8 w-px bg-white/10 sm:block" />
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </span>
            <div>
              <div className="text-[12px] font-semibold text-white">Offline</div>
              <div className="text-[11px] text-mist">{PLACEHOLDERS.venue}</div>
            </div>
          </div>
          <div className="hidden h-8 w-px bg-white/10 sm:block" />
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>
              </svg>
            </span>
            <div>
              <div className="text-[12px] font-semibold text-white">Can't make it live?</div>
              <div className="text-[11px] text-mist">Lifetime recording access included</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ k, v, color }: { k: string; v: string; color?: string }) {
  return (
    <div className="flex items-center justify-between border-t border-white/5 py-1.5">
      <span className="text-mist">{k}</span>
      <span className="text-silver" style={color ? { color } : undefined}>{v}</span>
    </div>
  );
}
