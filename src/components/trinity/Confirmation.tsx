import { motion } from "framer-motion";
import { BRAND, PLACEHOLDERS } from "@/lib/trinity";

const Checkmark = () => (
  <svg width="48" height="48" viewBox="0 0 52 52" fill="none" className="relative z-10">
    <motion.circle
      cx="26"
      cy="26"
      r="25"
      stroke="url(#successGrad)"
      strokeWidth="3"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    />
    <motion.path
      d="M16 26L23 33L36 18"
      stroke="url(#successGrad)"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 0.5, duration: 0.5, ease: "easeInOut" }}
    />
    <defs>
      <linearGradient id="successGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#22C55E" />
        <stop offset="100%" stopColor="#10B981" />
      </linearGradient>
    </defs>
  </svg>
);

export function Confirmation({ name, onClose }: { name: string; onClose?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 grid place-items-center bg-black/98 backdrop-blur-2xl px-4 sm:px-6"
    >
      {/* Glow Backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_600px_at_50%_40%,rgba(240,90,58,0.06),transparent_80%)]" />

      <motion.div 
        initial={{ scale: 0.95, y: 15 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-lg rounded-3xl glass-strong luminous-border px-6 py-8 sm:p-10 text-center shadow-[0_32px_80px_rgba(0,0,0,0.8)]"
      >
        {/* Animated Checkmark Wrapper */}
        <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.14),transparent_70%)] blur-md" />
          <motion.div
            className="absolute -inset-2 rounded-full border border-dashed border-emerald-500/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
          <Checkmark />
        </div>

        <div className="text-[10px] tracking-[0.3em] font-semibold text-emerald-400 uppercase">
          Registration Confirmed
        </div>

        <h3 className="mt-4 font-display text-2xl sm:text-3xl text-gradient-silver font-bold leading-tight">
          Welcome to Trinity, {name.split(" ")[0] || "Builder"}.
        </h3>

        <p className="mt-3.5 text-[13.5px] leading-relaxed text-mist max-w-md mx-auto">
          Your seat is secured for **{BRAND.dates}**. We have sent your pass, joining instructions, and prep kit to your inbox.
        </p>

        {/* Color-coded Day Badges */}
        <div className="mt-8 grid grid-cols-3 gap-3">
          <DayInfo day="Day 1" date="17 Jul" tool="Claude AI" color="#D97757" />
          <DayInfo day="Day 2" date="18 Jul" tool="OpenClaw" color="#FF4D4D" />
          <DayInfo day="Day 3" date="19 Jul" tool="Google Omni" color="#4285F4" />
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a
            href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Trinity+AI+Bootcamp&dates=20260717T043000Z/20260719T133000Z&details=Three-day+hands-on+AI+Bootcamp+by+NeoMinds+Tech+Hub.+Day+1:+Claude+AI,+Day+2:+OpenClaw,+Day+3:+Google+Omni.&location=Moguls+Court,+Basheerbagh,+Hyderabad"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-full bg-white hover:bg-white/95 text-black hover:scale-[1.02] py-3 text-[13px] font-semibold text-center transition-all active:scale-[0.98]"
          >
            📅 Add to Calendar
          </a>
          {onClose && (
            <button
              onClick={onClose}
              className="flex-1 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] py-3 text-[13px] font-semibold text-white transition-all active:scale-[0.98]"
            >
              Back to Site
            </button>
          )}
        </div>

        <div className="mt-7 text-[11px] text-mist/60 border-t border-white/5 pt-5">
          Questions? Contact us at <a href={`mailto:${PLACEHOLDERS.email}`} className="text-silver hover:underline">{PLACEHOLDERS.email}</a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function DayInfo({ day, date, tool, color }: { day: string; date: string; tool: string; color: string }) {
  return (
    <motion.div 
      whileHover={{ y: -3 }}
      className="rounded-2xl glass p-3 text-center border transition-all"
      style={{ borderColor: `${color}18`, background: "rgba(255,255,255,0.01)" }}
    >
      <div className="text-[9px] uppercase tracking-wider text-mist/65">{day}</div>
      <div className="text-[10px] sm:text-[11px] font-bold font-display mt-1" style={{ color }}>{tool}</div>
      <div className="text-[11px] font-semibold text-silver/85 mt-0.5">{date}</div>
    </motion.div>
  );
}
