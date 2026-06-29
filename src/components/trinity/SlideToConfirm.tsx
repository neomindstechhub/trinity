import React, { useLayoutEffect, useRef, useState } from "react";
import { motion, useAnimation, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

interface SlideToConfirmProps {
  text?: string;
  successText?: string;
  onConfirm: () => Promise<void> | void;
  height?: number;
  className?: string;
  /** "dark" (default) for landing page, "light" for inside registration card */
  variant?: "dark" | "light";
}

export function SlideToConfirm({
  text = "Slide to confirm",
  successText = "Confirmed!",
  onConfirm,
  height = 60,
  className = "",
  variant = "dark",
}: SlideToConfirmProps) {
  const isLight = variant === "light";
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");
  const [width, setWidth] = useState(340);
  const wrapRef    = useRef<HTMLDivElement>(null);
  const controls   = useAnimation();
  const x          = useMotionValue(0);

  // Auto-detect container width
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    obs.observe(el);
    setWidth(el.getBoundingClientRect().width);
    return () => obs.disconnect();
  }, []);

  const thumbSize  = height - 8;
  const trackWidth = Math.max(0, width - height);

  const textOpacity = useTransform(x, [0, trackWidth * 0.45], [1, 0]);
  const fillWidth   = useTransform(x, [0, trackWidth], [height, width]);

  const handleDragEnd = async () => {
    if (state !== "idle") return;
    if (x.get() >= trackWidth * 0.88) {
      controls.start({ x: trackWidth, transition: { type: "spring", stiffness: 380, damping: 28 } });
      setState("loading");
      try {
        await onConfirm();
        setState("success");
      } catch {
        setState("idle");
        controls.start({ x: 0, transition: { type: "spring", stiffness: 380, damping: 28 } });
      }
    } else {
      controls.start({ x: 0, transition: { type: "spring", stiffness: 380, damping: 28 } });
    }
  };

  return (
    <div ref={wrapRef} className={`w-full ${className}`}>
      <div
        className="relative flex items-center justify-center overflow-hidden select-none"
        style={{
          width: "100%",
          height,
          borderRadius: height / 2,
          background: isLight ? "rgba(240,90,58,0.04)" : "rgba(255,255,255,0.04)",
          border: state === "success"
            ? "1.5px solid rgba(34,197,94,0.45)"
            : isLight
              ? "1.5px solid rgba(240,90,58,0.25)"
              : "1.5px solid rgba(255,255,255,0.1)",
          boxShadow: state === "success"
            ? "0 0 24px rgba(34,197,94,0.15)"
            : isLight
              ? "0 0 0 3px rgba(240,90,58,0.08)"
              : "0 0 0 1px rgba(255,255,255,0.03) inset",
          backdropFilter: "blur(16px)",
          transition: "border-color 0.4s, box-shadow 0.4s",
        }}
      >
        {/* Progress fill */}
        <motion.div
          className="absolute left-0 top-0 h-full"
          style={{
            width:           state === "success" ? width : fillWidth,
            borderRadius:    height / 2,
            background:      state === "success"
              ? "linear-gradient(90deg, rgba(34,197,94,0.18) 0%, rgba(34,197,94,0.08) 100%)"
              : "linear-gradient(90deg, rgba(217,119,87,0.22) 0%, rgba(255,77,77,0.12) 100%)",
          }}
          animate={{ width: state === "success" ? width : undefined }}
          transition={{ duration: 0.4 }}
        />

        {/* Idle text */}
        {state !== "success" && (
          <motion.span
            className="absolute font-medium text-sm tracking-wide pointer-events-none"
            style={{
              opacity: state === "idle" ? textOpacity : 0,
              color: isLight ? "rgba(107,95,87,0.85)" : "rgba(200,200,200,0.75)",
              fontFamily: "var(--font-sans)",
              letterSpacing: "0.04em",
              paddingLeft: thumbSize + 16,
            }}
          >
            {text}
          </motion.span>
        )}

        {/* Success text */}
        <motion.span
          className="absolute font-semibold text-sm tracking-wide pointer-events-none"
          style={{ color: "rgba(134,239,172,0.9)", fontFamily: "var(--font-sans)" }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: state === "success" ? 1 : 0, y: state === "success" ? 0 : 8 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        >
          {successText}
        </motion.span>

        {/* Draggable thumb */}
        <motion.div
          drag={state === "idle" ? "x" : false}
          dragConstraints={{ left: 0, right: trackWidth }}
          dragElastic={0.04}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          initial={false}
          whileTap={{ scale: state === "idle" ? 0.92 : 1 }}
          animate={
            state === "success"
              ? { x: trackWidth, backgroundColor: "rgba(34,197,94,0.9)" }
              : controls
          }
          className="absolute left-1 z-10 flex items-center justify-center"
          style={{
            width:        thumbSize,
            height:       thumbSize,
            borderRadius: "50%",
            x,
            background:   state === "success"
              ? "rgba(34,197,94,0.9)"
              : "linear-gradient(135deg, #D97757 0%, #FF4D4D 100%)",
            boxShadow:    state === "success"
              ? "0 0 20px rgba(34,197,94,0.45)"
              : "0 4px 20px rgba(217,119,87,0.5), 0 2px 8px rgba(0,0,0,0.4)",
            cursor:       state === "idle" ? "grab" : "default",
            transition:   "background 0.3s, box-shadow 0.3s",
          }}
        >
          {/* Arrow — idle */}
          <motion.div
            className="absolute"
            animate={{ scale: state === "idle" ? 1 : 0, opacity: state === "idle" ? 1 : 0 }}
            transition={{ duration: 0.18 }}
          >
            <ArrowRight className="h-5 w-5 text-white" strokeWidth={2.5} />
          </motion.div>

          {/* macOS spinner — loading */}
          <motion.div
            className="absolute flex h-full w-full items-center justify-center"
            animate={{ scale: state === "loading" ? 1 : 0, opacity: state === "loading" ? 1 : 0 }}
            transition={{ duration: 0.18 }}
          >
            <div className="relative h-[20px] w-[20px]">
              {[...Array(12)].map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute left-[9px] top-0 h-[5.5px] w-[1.8px] rounded-full bg-white"
                  style={{ rotate: i * 30, transformOrigin: "center 10px" }}
                  animate={{ opacity: [0.15, 1, 0.15] }}
                  transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.091, ease: "linear" }}
                />
              ))}
            </div>
          </motion.div>

          {/* Check — success */}
          <motion.div
            className="absolute text-white"
            animate={{ scale: state === "success" ? 1 : 0, opacity: state === "success" ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 18 }}
          >
            <Check className="h-5 w-5" strokeWidth={3} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
