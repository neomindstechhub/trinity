import { motion } from "framer-motion";
import { BRAND } from "@/lib/trinity";
import { TrinityEmblem, TrinityWordmark } from "./TrinityEmblem";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-mesh">
      {/* atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(20,28,40,0.7),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#040608]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center gap-8 px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[11px] tracking-[0.18em] text-mist"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          PRESENTED BY NEOMINDS TECH HUB
        </motion.div>

        {/* Emblem */}
        <div className="relative flex items-center justify-center">
          <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,200,150,0.08),transparent_70%)] blur-2xl" />
          <TrinityEmblem size={520} className="relative" />
        </div>

        {/* Wordmark */}
        <div className="-mt-4">
          <TrinityWordmark />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="max-w-xl text-[15px] sm:text-base text-mist"
        >
          {BRAND.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.85, duration: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-2.5 text-[12px]"
        >
          <span className="rounded-full glass px-3.5 py-1.5 text-silver">{BRAND.dates}</span>
          <span className="rounded-full glass px-3.5 py-1.5 text-mist">Online</span>
          <span className="rounded-full glass px-3.5 py-1.5 text-mist">Offline</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-3"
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

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] text-mist"
      >
        SCROLL
      </motion.div>
    </section>
  );
}
