import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/trinity";

const Hero3D = lazy(() => import("./Hero3D").then((m) => ({ default: m.Hero3D })));

export function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[720px] w-full overflow-hidden bg-mesh">
      <div className="absolute inset-0">
        <Suspense fallback={<div className="absolute inset-0 bg-mesh" />}>
          <Hero3D />
        </Suspense>
      </div>

      {/* readability scrim — keeps title legible against orbiting scene */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_55%,rgba(4,6,8,0.78),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#040608]" />

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-5 flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[11px] tracking-[0.18em] text-mist"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          PRESENTED BY NEOMINDS TECH HUB
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          className="font-display text-[clamp(2.5rem,8vw,6.5rem)] font-bold leading-[0.95] text-gradient-aurora"
        >
          {BRAND.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.8 }}
          className="mt-5 max-w-xl text-[15px] sm:text-base text-mist"
        >
          {BRAND.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.7 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5 text-[12px]"
        >
          <span className="rounded-full glass px-3.5 py-1.5 text-silver">{BRAND.dates}</span>
          <span className="rounded-full glass px-3.5 py-1.5 text-mist">Online</span>
          <span className="rounded-full glass px-3.5 py-1.5 text-mist">Offline</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#register"
            className="group relative overflow-hidden rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
          >
            Reserve Your Seat
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href="#schedule"
            className="rounded-full glass-strong px-6 py-3 text-sm font-medium text-silver transition-colors hover:text-white"
          >
            View Schedule
          </a>
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] text-mist"
      >
        SCROLL
      </motion.div>
    </section>
  );
}
