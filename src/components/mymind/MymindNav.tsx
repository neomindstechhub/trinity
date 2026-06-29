import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { X, Menu } from "lucide-react";

const NAV_LINKS = [
  { label: "What", href: "#what" },
  { label: "Why", href: "#why" },
  { label: "How", href: "#how" },
  { label: "What's New", href: "#whats-new" },
];

export function MymindNav() {
  const lastY = useRef(0);
  const [isHidden, setIsHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (menuOpen) return;
      const currentY = window.scrollY;
      setScrolled(currentY > 20);
      const scrollingDown = currentY > lastY.current;
      setIsHidden(scrollingDown && currentY > 80);
      lastY.current = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -10, opacity: 0 }}
        animate={{
          y: isHidden && !menuOpen ? "-110%" : 0,
          opacity: 1,
        }}
        transition={{ duration: isHidden ? 0.25 : 0.35, ease: "easeInOut" }}
        className="fixed left-0 right-0 top-0 z-50"
        style={{
          background: scrolled ? "rgba(255,255,255,0.96)" : "rgba(255,255,255,1)",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.08)" : "none",
          borderBottom: scrolled ? "1px solid #E2E6EE" : "none",
          transition: "background 0.3s, box-shadow 0.3s",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          {/* Left: Logo + colored dots */}
          <div className="flex items-center gap-3">
            <a href="/mymind" className="flex items-center gap-2">
              <span
                className="text-xl font-bold tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#24272D" }}
              >
                mymind
              </span>
            </a>
            <div className="hidden items-center gap-1.5 sm:flex">
              <span className="h-2 w-2 rounded-full" style={{ background: "#FF5924" }} />
              <span className="h-2 w-2 rounded-full" style={{ background: "#FFE926" }} />
              <span className="h-2 w-2 rounded-full" style={{ background: "#FF7DD3" }} />
              <span className="h-2 w-2 rounded-full" style={{ background: "#5CB13E" }} />
            </div>
          </div>

          {/* Center: Nav links (desktop) */}
          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-sm transition-colors duration-200"
                style={{ color: "#748297" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#24272D")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#748297")}
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-0 h-px w-0 rounded-full bg-current transition-all duration-300 group-hover:w-full"
                  style={{ background: "#24272D" }}
                />
              </a>
            ))}
          </nav>

          {/* Right: Log in + Sign up */}
          <div className="flex items-center gap-3">
            <a
              href="#login"
              className="hidden text-sm transition-colors duration-200 md:block"
              style={{ color: "#748297" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#24272D")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#748297")}
            >
              Log in
            </a>
            <a
              href="#signup"
              className="rounded-full px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:shadow-lg"
              style={{ background: "#FF5924" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(255,89,36,0.45)")
              }
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.boxShadow = "")}
            >
              Sign up
            </a>

            {/* Hamburger - mobile */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-lg md:hidden"
              style={{ color: "#748297" }}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-white md:hidden"
          >
            <div className="h-[56px] shrink-0" />
            <nav className="flex flex-1 flex-col items-start justify-center gap-1 px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  className="w-full border-b py-5 text-2xl font-semibold"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: "#24272D",
                    borderColor: "#E2E6EE",
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.06 + 0.05, duration: 0.3 }}
                className="mt-8 flex w-full flex-col gap-3"
              >
                <a
                  href="#login"
                  onClick={() => setMenuOpen(false)}
                  className="w-full rounded-full border py-3 text-center text-sm font-medium transition-colors"
                  style={{ color: "#24272D", borderColor: "#E2E6EE" }}
                >
                  Log in
                </a>
                <a
                  href="#signup"
                  onClick={() => setMenuOpen(false)}
                  className="w-full rounded-full py-3 text-center text-sm font-medium text-white"
                  style={{ background: "#FF5924" }}
                >
                  Sign up
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
