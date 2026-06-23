import { motion } from "framer-motion";

const LINKS = [
  { href: "#trinity", label: "Mentors" },
  { href: "#why", label: "Why" },
  { href: "#schedule", label: "Schedule" },
  { href: "#pricing", label: "Pricing" },
];

export function Nav() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-40"
    >
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full glass px-5 py-3">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-white/20 to-white/5 luminous-border">
            <span className="font-display text-[11px] font-bold text-white-soft">N</span>
          </span>
          <span className="font-display text-sm tracking-wider text-silver">NEOMINDS</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-[13px] text-mist">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#register"
          className="rounded-full bg-white text-black text-[12.5px] font-medium px-4 py-2 transition-transform hover:scale-[1.03]"
        >
          Reserve Seat
        </a>
      </div>
    </motion.header>
  );
}
