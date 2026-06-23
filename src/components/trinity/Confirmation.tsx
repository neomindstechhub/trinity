import { motion } from "framer-motion";
import { BRAND, PLACEHOLDERS } from "@/lib/trinity";

export function Confirmation({ name }: { name: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 grid place-items-center bg-[#040608]/95 backdrop-blur-xl px-6"
    >
      <div className="relative w-full max-w-lg rounded-2xl glass-strong luminous-border p-10 text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255,255,255,0.9), rgba(255,255,255,0.1) 60%, transparent 70%)",
          }}
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            className="h-10 w-10 rounded-full bg-white"
          />
        </motion.div>
        <div className="text-[11px] tracking-[0.3em] text-mist">YOU'RE IN</div>
        <h3 className="mt-3 font-display text-3xl text-gradient-silver">Welcome to Trinity, {name.split(" ")[0] || "Builder"}.</h3>
        <p className="mt-4 text-[14px] text-mist">
          Your seat is reserved for {BRAND.dates}. Joining instructions and your prep kit will land in your inbox shortly.
        </p>
        <div className="mt-6 grid grid-cols-3 gap-3 text-[12px]">
          <Info k="Day 1" v="10 Jul" />
          <Info k="Day 2" v="11 Jul" />
          <Info k="Day 3" v="12 Jul" />
        </div>
        <div className="mt-6 text-[11px] text-mist">
          Questions? Reach us at <span className="text-silver">{PLACEHOLDERS.email}</span>
        </div>
      </div>
    </motion.div>
  );
}

function Info({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-lg glass p-3">
      <div className="text-mist">{k}</div>
      <div className="mt-0.5 font-display text-white">{v}</div>
    </div>
  );
}
