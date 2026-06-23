import { useState } from "react";
import { motion } from "framer-motion";
import { PILLARS, PLACEHOLDERS } from "@/lib/trinity";
import { SectionHeader } from "./Mentors";

export function Schedule() {
  const [mode, setMode] = useState<"online" | "offline">("online");
  return (
    <section id="schedule" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="FORMAT & SCHEDULE" title="Three days. Three hours each. Pick your mode." />

        <div className="mt-10 inline-flex rounded-full glass p-1">
          {(["online", "offline"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`relative rounded-full px-5 py-2 text-[13px] font-medium transition-colors ${
                mode === m ? "text-black" : "text-mist hover:text-white"
              }`}
            >
              {mode === m && (
                <motion.span
                  layoutId="mode-pill"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                />
              )}
              <span className="relative capitalize">{m}</span>
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.day}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="rounded-2xl glass-strong luminous-border p-6"
            >
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="text-[10px] tracking-[0.25em] text-mist">DAY {p.day}</div>
                  <div className="mt-1 font-display text-3xl text-white">{p.date}</div>
                  <div className="text-[12px] text-mist">2026</div>
                </div>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: p.color, boxShadow: `0 0 14px ${p.color}` }}
                />
              </div>
              <div className="mt-6 space-y-2 text-[13px] text-mist">
                <Row k="Mentor" v={p.mentor} />
                <Row k="Tool" v={p.tool} />
                <Row k="Time" v={PLACEHOLDERS.scheduleTimes} />
                <Row k={mode === "online" ? "Platform" : "Venue"} v={mode === "online" ? PLACEHOLDERS.platform : PLACEHOLDERS.venue} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-t border-white/5 py-1.5">
      <span className="text-mist">{k}</span>
      <span className="text-silver">{v}</span>
    </div>
  );
}
