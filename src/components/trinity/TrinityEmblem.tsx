import { motion, useReducedMotion } from "framer-motion";

interface Props {
  size?: number;
  className?: string;
}

const ARCS = [
  { id: "amber", from: "#D97757", to: "#FF8A3D", glow: "#FF8A3D", r: 210, rot: 215, speed: 24, dir: 1 },
  { id: "blue", from: "#4285F4", to: "#8AB4F8", glow: "#4285F4", r: 175, rot: 60, speed: 30, dir: -1 },
  { id: "red", from: "#FF4D4D", to: "#EE4444", glow: "#FF4D4D", r: 245, rot: 270, speed: 20, dir: 1 },
];

export function TrinityEmblem({ size = 520, className = "" }: Props) {
  const reduced = useReducedMotion();
  const cx = 300;
  const cy = 300;

  return (
    <svg
      viewBox="0 0 600 600"
      width={size}
      height={size}
      className={className}
      style={{ display: "block", maxWidth: "100%" }}
      aria-hidden="true"
    >
      <defs>
        {ARCS.map((a) => (
          <linearGradient key={a.id} id={`grad-${a.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={a.from} />
            <stop offset="100%" stopColor={a.to} />
          </linearGradient>
        ))}
        <radialGradient id="coreHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="35%" stopColor="#ffe6c8" stopOpacity="0.55" />
          <stop offset="70%" stopColor="#8ab4f8" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <filter id="softBloom" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id="wideBloom" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      {/* faint concentric HUD rings */}
      {[140, 175, 210, 245, 280].map((r, i) => (
        <motion.circle
          key={r}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="rgba(180,190,210,0.18)"
          strokeWidth={1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 + i * 0.08, duration: 0.8 }}
        />
      ))}

      {/* tick marks */}
      {Array.from({ length: 60 }).map((_, i) => {
        const angle = (i * 360) / 60;
        const rad = (angle * Math.PI) / 180;
        const r1 = 285;
        const r2 = i % 5 === 0 ? 295 : 290;
        
        // Round coordinates to 4 decimal places to prevent SSR vs Client hydration mismatches
        const x1 = parseFloat((cx + Math.cos(rad) * r1).toFixed(4));
        const y1 = parseFloat((cy + Math.sin(rad) * r1).toFixed(4));
        const x2 = parseFloat((cx + Math.cos(rad) * r2).toFixed(4));
        const y2 = parseFloat((cy + Math.sin(rad) * r2).toFixed(4));
        
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="rgba(180,190,210,0.22)"
            strokeWidth={1}
          />
        );
      })}

      {/* Arcs */}
      {ARCS.map((a, idx) => {
        const C = 2 * Math.PI * a.r;
        // Round to 4 decimal places to prevent SSR vs Client hydration mismatches
        const dash = parseFloat((C * 0.32).toFixed(4));
        const gap = parseFloat((C - dash).toFixed(4));
        const dashArray = `${dash} ${gap}`;
        const spin = reduced
          ? {}
          : {
              animate: { rotate: a.dir * 360 },
              transition: { repeat: Infinity, ease: "linear", duration: a.speed },
            };
        return (
          <motion.g
            key={a.id}
            style={{ originX: "300px", originY: "300px", transformBox: "fill-box" } as any}
            initial={{ rotate: a.rot, opacity: 0 }}
            animate={reduced ? { rotate: a.rot, opacity: 1 } : { rotate: a.rot + a.dir * 360, opacity: 1 }}
            transition={{
              rotate: { repeat: Infinity, ease: "linear", duration: a.speed, delay: 1.6 + idx * 0.05 },
              opacity: { duration: 0.6, delay: 0.4 + idx * 0.15 },
            }}
          >
            {/* wide soft bloom */}
            <circle
              cx={cx}
              cy={cy}
              r={a.r}
              fill="none"
              stroke={a.glow}
              strokeWidth={14}
              strokeLinecap="round"
              strokeDasharray={dashArray}
              opacity={0.35}
              filter="url(#wideBloom)"
            />
            {/* tight bloom */}
            <circle
              cx={cx}
              cy={cy}
              r={a.r}
              fill="none"
              stroke={a.glow}
              strokeWidth={9}
              strokeLinecap="round"
              strokeDasharray={dashArray}
              opacity={0.75}
              filter="url(#softBloom)"
            />
            {/* sharp arc with intro draw */}
            <motion.circle
              cx={cx}
              cy={cy}
              r={a.r}
              fill="none"
              stroke={`url(#grad-${a.id})`}
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray={dashArray}
              initial={{ strokeDashoffset: dash }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.2, delay: 0.5 + idx * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
            />
          </motion.g>
        );
      })}

      {/* Core halo (breathing) */}
      <motion.circle
        cx={cx}
        cy={cy}
        r={90}
        fill="url(#coreHalo)"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={reduced ? { opacity: 0.9, scale: 1 } : { opacity: [0.7, 1, 0.7], scale: [1, 1.08, 1] }}
        transition={{
          opacity: { repeat: Infinity, duration: 3.2, ease: "easeInOut", delay: 1.6 },
          scale: { repeat: Infinity, duration: 3.2, ease: "easeInOut", delay: 1.6 },
        }}
        style={{ transformOrigin: "300px 300px" }}
      />

      {/* white-hot core */}
      <motion.circle
        cx={cx}
        cy={cy}
        r={11}
        fill="#fff"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.5, type: "spring", stiffness: 220 }}
      />

      {/* 4-point lens flare */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 0.8 } : { opacity: [0.55, 1, 0.55] }}
        transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut", delay: 1.6 }}
      >
        <rect x={cx - 1} y={cy - 110} width={2} height={220} fill="#fff" opacity={0.55} filter="url(#softBloom)" />
        <rect x={cx - 110} y={cy - 1} width={220} height={2} fill="#fff" opacity={0.55} filter="url(#softBloom)" />
        <rect x={cx - 0.5} y={cy - 60} width={1} height={120} fill="#fff" />
        <rect x={cx - 60} y={cy - 0.5} width={120} height={1} fill="#fff" />
      </motion.g>
    </svg>
  );
}

export function TrinityWordmark({ initializing = true }: { initializing?: boolean }) {
  const reduced = useReducedMotion();
  const letters = "TRINITY".split("");
  return (
    <div className="flex flex-col items-center gap-3">
      {initializing && (
        <div className="flex gap-[0.35em] text-[10px] tracking-[0.55em] text-mist">
          {"INITIALIZING".split("").map((c, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
            >
              {c}
            </motion.span>
          ))}
        </div>
      )}
      <div className="trinity-chrome-wrap relative">
        <h1
          className="trinity-chrome font-display font-black uppercase leading-none"
          style={{ fontSize: "clamp(2.8rem, 9vw, 7rem)", letterSpacing: "0.18em" }}
        >
          {letters.map((c, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.9 + i * 0.06, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
              style={{ display: "inline-block" }}
            >
              {c}
            </motion.span>
          ))}
        </h1>
        {!reduced && <span className="trinity-sheen" aria-hidden="true" />}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="trinity-tri-gradient text-[11px] sm:text-xs tracking-[0.42em] font-medium"
      >
        THREE POWERS · ONE FUTURE
      </motion.div>
    </div>
  );
}
