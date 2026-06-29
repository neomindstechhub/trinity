import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export function MymindManifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!headlineRef.current) return;

      const text = headlineRef.current.textContent ?? "";
      const words = text.split(" ");

      headlineRef.current.innerHTML = words
        .map(
          (word) =>
            `<span class="mm-word" style="display:inline-block; opacity:0; transform:translateY(20px); margin-right:0.25em;">${word}</span>`
        )
        .join("");

      const wordEls = headlineRef.current.querySelectorAll(".mm-word");

      gsap.to(wordEls, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: headlineRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      className="w-full py-24"
      style={{ background: "#F0F2F5" }}
      ref={containerRef}
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-6 text-xs font-semibold uppercase tracking-[0.2em]"
          style={{ color: "#FF5924" }}
        >
          Our Manifesto
        </motion.p>

        {/* Animated headline */}
        <h2
          ref={headlineRef}
          className="mb-8 font-bold leading-tight tracking-tight"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(1.75rem, 4vw, 3rem)",
            color: "#24272D",
          }}
        >
          A private place to save your most precious notes, images, quotes and highlights.
        </h2>

        {/* Body */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto max-w-2xl text-lg leading-relaxed"
          style={{ color: "#748297" }}
        >
          Enhanced with AI to help you remember without wasting time on categorizing &amp; organizing.
        </motion.p>
      </div>
    </section>
  );
}
