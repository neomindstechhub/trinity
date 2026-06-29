import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const AI_VIDEO =
  "https://carbon-media.accelerator.net/00000000001/jzpbnTdXEOLcwLdnXy7RcE;1440x1222/frame(1).webm";

export function MymindAI() {
  return (
    <section className="w-full py-24" style={{ background: "#F0F2F5" }} id="how">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Text — left */}
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "#FF5924" }}
            >
              It Just Works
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
              Just save it.{" "}
              <span
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1 align-middle"
                style={{ background: "#FF592420", color: "#FF5924" }}
              >
                <Sparkles size={18} className="shrink-0" />
                Artificial Intelligence
              </span>{" "}
              takes care of the rest.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg leading-relaxed"
              style={{ color: "#748297" }}
            >
              Save anything with a click and stay in the flow. mymind understands what it is and
              remembers the important details, so you don't have to.
            </motion.p>
          </div>

          {/* Video — right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex-1 overflow-hidden rounded-2xl shadow-xl"
            style={{ border: "1px solid #E2E6EE" }}
          >
            <video
              src={AI_VIDEO}
              autoPlay
              loop
              muted
              playsInline
              className="h-auto w-full object-cover"
              style={{ display: "block" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
