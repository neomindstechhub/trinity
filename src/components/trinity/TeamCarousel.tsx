import React, { useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  tag?: string;
  tagColor?: string;
  bio?: string;
  accentColor?: string;
}

interface TeamCarouselProps {
  members: TeamMember[];
  cardWidth?: number;
  cardHeight?: number;
  autoPlay?: number;
  pauseOnHover?: boolean;
  sideCardScale?: number;
  sideCardOpacity?: number;
  animationDuration?: number;
}

export function TeamCarousel({
  members,
  cardWidth = 300,
  cardHeight = 420,
  autoPlay = 0,
  pauseOnHover = true,
  sideCardScale = 0.82,
  sideCardOpacity = 0.55,
  animationDuration = 600,
}: TeamCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = members.length;

  const paginate = useCallback(
    (dir: number) => {
      setDirection(dir);
      setCurrent((c) => (c + dir + total) % total);
    },
    [total],
  );

  // Auto-play
  useEffect(() => {
    if (!autoPlay || paused) return;
    const id = setInterval(() => paginate(1), autoPlay);
    return () => clearInterval(id);
  }, [autoPlay, paused, paginate]);

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") paginate(-1);
      if (e.key === "ArrowRight") paginate(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paginate]);

  // Touch
  const [touchX, setTouchX] = useState(0);
  const onTouchStart = (e: React.TouchEvent) => setTouchX(e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) paginate(diff > 0 ? 1 : -1);
  };

  const dur = animationDuration / 1000;
  const ease = [0.25, 0.46, 0.45, 0.94] as const;

  // Position each card relative to active
  const getStyle = (idx: number) => {
    const diff = ((idx - current + total) % total + total) % total;
    // diff: 0=center, 1=right-1, 2=right-2, total-1=left-1, total-2=left-2

    const base = { transition: { duration: dur, ease } };

    if (diff === 0)
      return { zIndex: 20, opacity: 1, scale: 1.08, x: 0, filter: "grayscale(0%) brightness(1)", pointerEvents: "auto" as const, ...base };
    if (diff === 1)
      return { zIndex: 10, opacity: sideCardOpacity, scale: sideCardScale, x: cardWidth * 0.78, filter: "grayscale(70%) brightness(0.7)", pointerEvents: "auto" as const, ...base };
    if (diff === 2)
      return { zIndex: 5, opacity: sideCardOpacity * 0.55, scale: sideCardScale * 0.88, x: cardWidth * 1.52, filter: "grayscale(100%) brightness(0.5)", pointerEvents: "none" as const, ...base };
    if (diff === total - 1)
      return { zIndex: 10, opacity: sideCardOpacity, scale: sideCardScale, x: -cardWidth * 0.78, filter: "grayscale(70%) brightness(0.7)", pointerEvents: "auto" as const, ...base };
    if (diff === total - 2)
      return { zIndex: 5, opacity: sideCardOpacity * 0.55, scale: sideCardScale * 0.88, x: -cardWidth * 1.52, filter: "grayscale(100%) brightness(0.5)", pointerEvents: "none" as const, ...base };
    return { zIndex: 0, opacity: 0, scale: 0.7, x: direction > 0 ? cardWidth * 2.5 : -cardWidth * 2.5, pointerEvents: "none" as const, ...base };
  };

  const active = members[current];

  return (
    <div
      className="flex flex-col items-center select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* ── Carousel track ── */}
      <div
        className="relative flex items-center justify-center w-full"
        style={{ height: cardHeight + 60, perspective: 1200 }}
      >
        {/* Left arrow */}
        <motion.button
          onClick={() => paginate(-1)}
          whileTap={{ scale: 0.88 }}
          className="absolute left-2 sm:left-6 z-30 flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:scale-110"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            backdropFilter: "blur(12px)",
          }}
        >
          <ChevronLeft className="h-5 w-5 text-white/70" />
        </motion.button>

        {/* Cards */}
        <div className="relative flex items-center justify-center" style={{ width: cardWidth, height: cardHeight }}>
          <AnimatePresence initial={false} custom={direction}>
            {members.map((m, idx) => {
              const style = getStyle(idx);
              const isCurrent = idx === current;
              const accentColor = m.accentColor ?? "#D97757";

              return (
                <motion.div
                  key={m.id}
                  className="absolute overflow-hidden cursor-pointer"
                  style={{
                    width: cardWidth,
                    height: cardHeight,
                    borderRadius: 24,
                    top: "50%",
                    left: "50%",
                    marginLeft: -cardWidth / 2,
                    marginTop: -cardHeight / 2,
                    background: "#0a0a0a",
                    border: isCurrent
                      ? `1px solid ${accentColor}50`
                      : "1px solid rgba(255,255,255,0.07)",
                    boxShadow: isCurrent
                      ? `0 0 0 1px ${accentColor}20, 0 32px 80px rgba(0,0,0,0.9), 0 0 40px ${accentColor}18`
                      : "0 16px 40px rgba(0,0,0,0.7)",
                  }}
                  animate={style}
                  onClick={() => {
                    if (!isCurrent) {
                      const diff = ((idx - current + total) % total);
                      paginate(diff <= total / 2 ? 1 : -1);
                    }
                  }}
                >
                  {/* Photo */}
                  {m.image ? (
                    <img
                      src={m.image}
                      alt={m.name}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                      style={{ filter: isCurrent ? "brightness(0.82)" : "brightness(0.5)" }}
                    />
                  ) : (
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        background: `radial-gradient(ellipse at 50% 40%, ${accentColor}25 0%, #060606 70%)`,
                      }}
                    >
                      <span
                        className="text-6xl font-black opacity-20 select-none"
                        style={{ fontFamily: "var(--font-display)", color: accentColor }}
                      >
                        {m.name.charAt(0)}
                      </span>
                    </div>
                  )}

                  {/* Top glow wash */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `radial-gradient(ellipse at 50% 0%, ${accentColor}18 0%, transparent 60%)`,
                    }}
                  />

                  {/* Tag badge */}
                  {m.tag && (
                    <div className="absolute top-4 left-4 z-10">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase backdrop-blur-md"
                        style={{
                          background: `${accentColor}18`,
                          border: `1px solid ${accentColor}45`,
                          color: accentColor,
                        }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: accentColor, boxShadow: `0 0 5px ${accentColor}` }} />
                        {m.tag}
                      </span>
                    </div>
                  )}

                  {/* Bottom overlay — only visible on active card */}
                  <div
                    className="absolute bottom-0 left-0 right-0 z-10 px-5 pb-5 pt-16"
                    style={{
                      background: "linear-gradient(to top, rgba(0,0,0,0.97) 0%, rgba(0,0,0,0.7) 60%, transparent 100%)",
                      opacity: isCurrent ? 1 : 0,
                      transition: "opacity 0.4s ease",
                    }}
                  >
                    <h3
                      className="font-bold leading-tight text-white"
                      style={{ fontFamily: "var(--font-display)", fontSize: "clamp(18px, 2.5vw, 24px)" }}
                    >
                      {m.name}
                    </h3>
                    <p className="mt-1 text-[12px] leading-relaxed" style={{ color: accentColor }}>
                      {m.role}
                    </p>
                    {m.bio && (
                      <p className="mt-2 text-[11px] text-white/40 font-mono tracking-wide">
                        {m.bio}
                      </p>
                    )}
                  </div>

                  {/* Bottom accent line */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[2px] pointer-events-none"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
                      opacity: isCurrent ? 0.8 : 0,
                      transition: "opacity 0.4s ease",
                    }}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Right arrow */}
        <motion.button
          onClick={() => paginate(1)}
          whileTap={{ scale: 0.88 }}
          className="absolute right-2 sm:right-6 z-30 flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:scale-110"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            backdropFilter: "blur(12px)",
          }}
        >
          <ChevronRight className="h-5 w-5 text-white/70" />
        </motion.button>
      </div>

      {/* ── Dots ── */}
      <div className="flex items-center gap-2.5 mt-2">
        {members.map((m, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
            className="transition-all duration-300"
            style={{
              width: i === current ? 24 : 8,
              height: 8,
              borderRadius: 4,
              background: i === current ? (m.accentColor ?? "#D97757") : "rgba(255,255,255,0.18)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
