import { motion } from "framer-motion";

const SMART_VIDEO =
  "https://carbon-media.accelerator.net/00000000001/a83yZfIzIHJezqfSiaBF7W;2880x2000/frame(1).webm";

export function MymindSmartBookmarking() {
  return (
    <section className="w-full bg-white py-24" id="what">
      <div className="mx-auto max-w-6xl px-6">
        {/* Text content */}
        <div className="mb-16 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: "#FF5924" }}
          >
            The Extension For Your Real Mind
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-5 font-bold leading-tight tracking-tight"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
              color: "#24272D",
            }}
          >
            The first and only extension for your real mind.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6 text-lg leading-relaxed"
            style={{ color: "#748297" }}
          >
            One place for everything you care about. No need to file it, label or even tag it. It's
            all magically organized and visualized for you.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            href="#magic"
            className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-[0.12em] transition-opacity hover:opacity-70"
            style={{ color: "#FF5924" }}
          >
            See the Magic of Smart Bookmarking →
          </motion.a>
        </div>

        {/* Video */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="overflow-hidden rounded-2xl shadow-xl"
          style={{ border: "1px solid #E2E6EE" }}
        >
          <video
            src={SMART_VIDEO}
            autoPlay
            loop
            muted
            playsInline
            className="h-auto w-full object-cover"
            style={{ display: "block" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
