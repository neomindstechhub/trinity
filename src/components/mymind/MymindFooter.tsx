import { motion } from "framer-motion";

export function MymindFooter() {
  return (
    <footer
      className="w-full"
      style={{
        background: "linear-gradient(180deg, #FFF1F1 0%, #ffffff 100%)",
      }}
    >
      <div className="mx-auto max-w-6xl px-6 py-24">
        {/* Large headline */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <h2
            className="mb-8 font-bold leading-tight tracking-tight"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.75rem)",
              color: "#24272D",
            }}
          >
            The first and only extension
            <br />
            for your real mind.
          </h2>

          <a
            href="#signup"
            className="inline-flex items-center gap-2 rounded-full border px-8 py-3.5 text-sm font-semibold transition-all duration-200 hover:shadow-lg"
            style={{
              borderColor: "#FF5924",
              color: "#FF5924",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "#FF5924";
              el.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "transparent";
              el.style.color = "#FF5924";
            }}
          >
            Create an account
          </a>
        </motion.div>

        {/* Divider */}
        <div className="mb-8 h-px w-full" style={{ background: "#E2E6EE" }} />

        {/* Bottom row */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs sm:flex-row">
          {/* Copyright */}
          <p style={{ color: "#748297" }}>
            &copy; {new Date().getFullYear()} mymind, Inc. All rights reserved.
          </p>

          {/* Center */}
          <p style={{ color: "#748297" }}>Made with love from New York City</p>

          {/* Links */}
          <div className="flex items-center gap-5">
            {["Terms", "Privacy", "FAQ"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="transition-colors hover:text-gray-800"
                style={{ color: "#748297" }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
