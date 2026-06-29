import { motion } from "framer-motion";

interface Feature {
  title: string;
  description: string;
  image: string;
}

const FEATURES: Feature[] = [
  {
    title: "Frictionless notetaking",
    description:
      "Ideas no longer slip away. Take quick notes on the go and enter Focus Mode to expand on them later.",
    image: "https://mymind.com/wp-content/uploads/2025/12/NOTE.png",
  },
  {
    title: "Smart bookmarking",
    description:
      "No URL is treated the same way. Your new mind knows if an item is an article, a product, a book or even a recipe.",
    image: "https://mymind.com/wp-content/uploads/2025/12/BKMRK.webp",
  },
  {
    title: "Read without distractions",
    description:
      "Save entire articles to your mind to read without clutter, ads or annoying pop-ups.",
    image: "https://mymind.com/wp-content/uploads/2025/12/READ.webp",
  },
  {
    title: "Smart Spaces",
    description:
      "Automatically grouped collections of related items. Your mind creates meaning from the chaos.",
    image: "https://mymind.com/wp-content/uploads/2025/12/SPACES.webp",
  },
];

const CARD_COLORS = ["#FF5924", "#FF7DD3", "#85D3FF", "#FFE926"];

export function MymindFeatures() {
  return (
    <section className="w-full py-24" style={{ background: "#F0F2F5" }}>
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: "#FF5924" }}
          >
            Your Private Oasis
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto max-w-2xl font-bold leading-tight tracking-tight"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
              color: "#24272D",
            }}
          >
            A treasure trove of ideas, inspiration &amp; references
          </motion.h2>
        </div>

        {/* 4-column grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm"
              style={{ border: "1px solid #E2E6EE" }}
            >
              {/* Image area */}
              <div
                className="relative h-48 overflow-hidden"
                style={{ background: CARD_COLORS[i] + "15" }}
              >
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget as HTMLImageElement;
                    target.style.display = "none";
                    const parent = target.parentElement;
                    if (parent) {
                      parent.style.background = CARD_COLORS[i] + "30";
                    }
                  }}
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <div
                  className="mb-2 h-1 w-8 rounded-full"
                  style={{ background: CARD_COLORS[i] }}
                />
                <h3
                  className="mb-2 text-base font-bold"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: "#24272D",
                  }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#748297" }}>
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
