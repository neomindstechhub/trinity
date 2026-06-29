import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "#trinity",  label: "Mentors",  color: "#FF4D4D" },
  { href: "#why",      label: "Why",       color: "#D97757" },
  { href: "#schedule", label: "Schedule",  color: "#4285F4" },
  { href: "#pricing",  label: "Pricing",   color: "#D97757" },
];

export function Nav() {
  const lastY = useRef(0);
  const [isHidden, setIsHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (menuOpen) return; // don't hide while menu is open
      const currentY = window.scrollY;
      const scrollingDown = currentY > lastY.current;
      setIsHidden(scrollingDown && currentY > 80);
      lastY.current = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: isHidden && !menuOpen ? "-110%" : 0, opacity: 1 }}
        transition={{ duration: isHidden ? 0.3 : 0.4, ease: "easeInOut" }}
        className="fixed left-0 right-0 top-0 z-50 px-3 sm:px-4"
      >
        <div className="luminous-border mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-2xl glass px-3 py-2 sm:mt-4 sm:rounded-full sm:px-4 sm:py-2.5">

          {/* ── Left: NeoMinds logo ── */}
          <a href="#top" className="flex shrink-0 items-center">
            <img
              src="/neominds.png"
              alt="NeoMinds Tech Hub"
              className="h-8 w-auto object-contain sm:h-9"
              style={{ mixBlendMode: "screen" }}
            />
          </a>

          {/* ── Center: nav links (desktop only) ── */}
          <nav className="hidden items-center gap-6 text-[13px] text-mist md:flex lg:gap-8">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative py-1 transition-colors duration-200 hover:text-white"
              >
                {l.label}
                <span
                  className="absolute bottom-0 left-0 h-[1.5px] w-0 rounded-full transition-all duration-300 group-hover:w-full"
                  style={{ background: l.color, boxShadow: `0 0 6px ${l.color}` }}
                />
              </a>
            ))}
          </nav>

          {/* ── Right: Trinity logo + CTA + hamburger ── */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            {/* Trinity logo */}
            <a href="#top" className="luminous-border block overflow-hidden rounded-xl" style={{ width: 36, height: 36 }}>
              <img
                src="/logo.PNG"
                alt="Trinity"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 38%" }}
              />
            </a>

            {/* Reserve Seat — hidden on very small screens to save space */}
            <a
              href="#register"
              className="relative xs:hidden inline-flex overflow-hidden rounded-full px-3.5 py-2 text-[11.5px] font-semibold text-white transition-all hover:scale-[1.04] hover:brightness-110 sm:px-4 sm:text-[12.5px]"
              style={{ background: "linear-gradient(130deg, #FF4D4D 0%, #D97757 48%, #4285F4 100%)" }}
            >
              <span
                aria-hidden
                className="absolute inset-0 rounded-full"
                style={{
                  background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.22) 50%, transparent 70%)",
                  backgroundSize: "200% 100%",
                  animation: "shimmer 2.5s linear infinite",
                }}
              />
              <span className="relative z-10">Reserve Seat</span>
            </a>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-xl border border-white/10 bg-white/5 md:hidden"
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="h-[1.5px] w-5 rounded-full bg-white origin-center transition-colors"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                className="h-[1.5px] w-5 rounded-full bg-white"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="h-[1.5px] w-5 rounded-full bg-white origin-center transition-colors"
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile full-screen menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col md:hidden"
            style={{ background: "rgba(0,0,0,0.96)", backdropFilter: "blur(20px)" }}
          >
            {/* Top spacer for nav bar height */}
            <div className="h-[72px] shrink-0" />

            {/* Links */}
            <nav className="flex flex-1 flex-col items-center justify-center gap-2 px-6">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                  className="group flex w-full items-center justify-between rounded-2xl px-6 py-5 transition-colors"
                  style={{ border: "1px solid rgba(255,255,255,0.07)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = `${l.color}12`)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "")}
                >
                  <span className="font-display text-2xl font-bold text-white">{l.label}</span>
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold"
                    style={{ background: `${l.color}20`, color: l.color }}
                  >
                    →
                  </span>
                </motion.a>
              ))}

              {/* CTA inside menu */}
              <motion.a
                href="#register"
                onClick={handleLinkClick}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: LINKS.length * 0.07 + 0.05, duration: 0.3 }}
                className="mt-4 w-full rounded-2xl px-6 py-5 text-center text-lg font-bold text-white transition-all active:scale-95"
                style={{ background: "linear-gradient(130deg, #FF4D4D 0%, #D97757 48%, #4285F4 100%)" }}
              >
                Reserve Seat
              </motion.a>
            </nav>

            {/* Bottom branding */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="flex items-center justify-center gap-3 pb-10 pt-6"
            >
              <img src="/neominds.png" alt="NeoMinds" className="h-6 w-auto object-contain opacity-50" style={{ mixBlendMode: "screen" }} />
              <span className="text-[11px] tracking-[0.2em] text-white/30">NEOMINDS TECH HUB</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
