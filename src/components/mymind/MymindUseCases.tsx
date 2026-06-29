import { useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import {
  Palette,
  PenLine,
  FlaskConical,
  Code2,
  GraduationCap,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface UseCase {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const USE_CASES: UseCase[] = [
  {
    title: "Designers",
    description:
      "Collect inspiration, color palettes, UI patterns, and visual references in one beautiful space. Your creative library, always at your fingertips.",
    icon: <Palette size={28} />,
    color: "#FF5924",
  },
  {
    title: "Writers",
    description:
      "Capture quotes, story ideas, research links, and writing prompts. Never lose a spark of creativity again.",
    icon: <PenLine size={28} />,
    color: "#FF7DD3",
  },
  {
    title: "Researchers",
    description:
      "Save papers, articles, and insights from across the web. mymind extracts key details so you can focus on thinking.",
    icon: <FlaskConical size={28} />,
    color: "#85D3FF",
  },
  {
    title: "Developers",
    description:
      "Bookmark docs, Stack Overflow answers, GitHub repos, and code snippets. Find them again with a natural language search.",
    icon: <Code2 size={28} />,
    color: "#5CB13E",
  },
  {
    title: "Students",
    description:
      "Organize class notes, lecture highlights, and study resources. Focus on learning, not filing.",
    icon: <GraduationCap size={28} />,
    color: "#FFE926",
  },
  {
    title: "Entrepreneurs",
    description:
      "Track ideas, market research, competitor insights, and opportunities. Build your second brain for business.",
    icon: <Lightbulb size={28} />,
    color: "#FF6866",
  },
];

export function MymindUseCases() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  return (
    <section className="w-full overflow-hidden bg-white py-24" id="why">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header row */}
        <div className="mb-12 flex items-end justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "#FF5924" }}
            >
              Use Cases
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-bold leading-tight tracking-tight"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                color: "#24272D",
              }}
            >
              Built for creative minds
            </motion.h2>
          </div>

          {/* Arrow nav */}
          <div className="flex items-center gap-2">
            <button
              onClick={scrollPrev}
              aria-label="Previous"
              className="flex h-10 w-10 items-center justify-center rounded-full border transition-all hover:shadow-md"
              style={{
                borderColor: "#E2E6EE",
                color: "#748297",
                background: "#fff",
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={scrollNext}
              aria-label="Next"
              className="flex h-10 w-10 items-center justify-center rounded-full border transition-all hover:shadow-md"
              style={{
                borderColor: "#E2E6EE",
                color: "#748297",
                background: "#fff",
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {USE_CASES.map((useCase, i) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                className="min-w-0 shrink-0 grow-0 basis-[85%] sm:basis-[45%] lg:basis-[30%]"
              >
                <div
                  className="flex h-full flex-col rounded-2xl p-6 transition-shadow hover:shadow-lg"
                  style={{
                    border: "1px solid #E2E6EE",
                    background: "#fff",
                  }}
                >
                  {/* Icon */}
                  <div
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      background: useCase.color + "18",
                      color: useCase.color,
                    }}
                  >
                    {useCase.icon}
                  </div>

                  <h3
                    className="mb-3 text-lg font-bold"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      color: "#24272D",
                    }}
                  >
                    {useCase.title}
                  </h3>

                  <p className="text-sm leading-relaxed" style={{ color: "#748297" }}>
                    {useCase.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dot indicators */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {USE_CASES.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                emblaApi?.scrollTo(i);
                setSelectedIndex(i);
              }}
              className="rounded-full transition-all duration-300"
              style={{
                width: selectedIndex === i ? 20 : 8,
                height: 8,
                background: selectedIndex === i ? "#FF5924" : "#E2E6EE",
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
