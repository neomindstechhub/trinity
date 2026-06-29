import { motion } from "framer-motion";

const SEARCH_VIDEO =
  "https://carbon-media.accelerator.net/00000000001/lGf6kOyeDKjeAZdenRgWv2;original.webm";

export function MymindSearch() {
  return (
    <section className="w-full bg-white py-24" id="why">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col-reverse items-center gap-12 lg:flex-row lg:gap-16">
          {/* Video — left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex-1 overflow-hidden rounded-2xl shadow-xl"
            style={{ border: "1px solid #E2E6EE" }}
          >
            <video
              src={SEARCH_VIDEO}
              autoPlay
              loop
              muted
              playsInline
              className="h-auto w-full object-cover"
              style={{ display: "block" }}
            />
          </motion.div>

          {/* Text — right */}
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "#FF5924" }}
            >
              No Wasted Time Or Energy
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-5 font-bold leading-tight tracking-tight"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                color: "#24272D",
              }}
            >
              Folders are dead. This is your personal search engine.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 text-lg leading-relaxed"
              style={{ color: "#748297" }}
            >
              Search by color, keyword, brand, date – whatever you think of first. Associative
              search &amp; visual cues work with your brain to find it instantly.
            </motion.p>

            <motion.a
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              href="#video"
              className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-[0.12em] transition-opacity hover:opacity-70"
              style={{ color: "#FF5924" }}
            >
              Watch the Video →
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
