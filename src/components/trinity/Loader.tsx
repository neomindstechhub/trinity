import { motion, AnimatePresence } from "framer-motion";

export function Loader({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[80] grid place-items-center bg-[#040608]"
        >
          <div className="relative h-40 w-40">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.15, duration: 0.6, ease: "easeOut" }}
                style={{
                  background: ["#00E5CC", "#D97757", "#4285F4"][i],
                  transformOrigin: "bottom center",
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  height: 80,
                  width: 1,
                  rotate: `${i * 120}deg`,
                  marginLeft: -0.5,
                  marginTop: -80,
                  boxShadow: `0 0 12px ${["#00E5CC", "#D97757", "#4285F4"][i]}`,
                }}
              />
            ))}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, duration: 0.7, ease: "easeOut" }}
              className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_40px_rgba(255,255,255,0.8)]"
            />
          </div>
          <div className="absolute bottom-12 text-[10px] tracking-[0.4em] text-mist">
            TRINITY · LOADING
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
