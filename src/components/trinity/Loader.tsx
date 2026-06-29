import { motion, AnimatePresence } from "framer-motion";

export function Loader({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-black"
        >
          {/* ── Logo ── */}
          <motion.img
            src="/logo.PNG"
            alt="Trinity Bootcamp"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-[70vw] max-w-[300px] object-contain sm:max-w-[340px]"
          />

          {/* ── "INITIALIZING TRINITY" ── */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-6 flex flex-col items-center gap-3 sm:mt-8"
          >
            <p className="text-[9px] font-semibold tracking-[0.45em] text-[#AAB4C3]/70 sm:tracking-[0.6em]">
              INITIALIZING TRINITY
            </p>

            {/* Three-dot pulse */}
            <div className="flex items-center gap-2">
              {([0, 1, 2] as const).map((i) => (
                <motion.span
                  key={i}
                  className="h-[4px] w-[4px] rounded-full bg-white/40"
                  animate={{ opacity: [0.2, 0.8, 0.2] }}
                  transition={{ duration: 1.2, delay: i * 0.22, repeat: Infinity, ease: "easeInOut" }}
                />
              ))}
            </div>
          </motion.div>

          {/* ── Progress bar ── */}
          <div className="absolute bottom-8 left-1/2 w-[140px] -translate-x-1/2 sm:bottom-10 sm:w-[200px]">
            <div className="h-px w-full rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-white/40"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
