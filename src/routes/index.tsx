import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Nav } from "@/components/trinity/Nav";
import { Mentors } from "@/components/trinity/Mentors";
import { Why } from "@/components/trinity/Why";
import { Schedule } from "@/components/trinity/Schedule";
import { Pricing } from "@/components/trinity/Pricing";
import { Registration } from "@/components/trinity/Registration";
import { Confirmation } from "@/components/trinity/Confirmation";
import { Footer } from "@/components/trinity/Footer";
import { Loader } from "@/components/trinity/Loader";
import { WhatsApp } from "@/components/trinity/WhatsApp";
import { CrewAIChatBox } from "@/components/trinity/CrewAIChatBox";
import { VideoSection } from "@/components/trinity/VideoSection";
import { SlideToConfirm } from "@/components/trinity/SlideToConfirm";
import { type PlanId, BRAND } from "@/lib/trinity";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Trinity Bootcamp — 3 Minds · 3 Days · One Future" },
      {
        name: "description",
        content:
          "Trinity Bootcamp by NeoMinds Tech Hub. Three mentors, three days, three AI tools — converging into one future. 17–19 July 2026.",
      },
      { property: "og:title", content: "Trinity Bootcamp — 3 Minds · 3 Days · One Future" },
      {
        property: "og:description",
        content: "A premium three-day AI bootcamp by NeoMinds Tech Hub. 17–19 July 2026.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<PlanId | null>(null);
  const [confirmedName, setConfirmedName] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  const handlePick = (plan: PlanId) => {
    setSelectedPlan(plan);
    requestAnimationFrame(() => {
      document.getElementById("register")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <main className="relative min-h-screen bg-black text-white-soft grain vignette">
      <Loader show={loading} />

      {/* Full-screen video section */}
      <section className="relative w-full h-screen overflow-hidden">
        <video
          src="/trinity.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient fade into page below */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black to-transparent z-10" />

        {/* Centered info and slider overlay exactly in the middle of the circular portal */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.0, duration: 0.8 }}
            className="pointer-events-auto max-w-sm w-full flex flex-col items-center justify-center gap-4 text-center select-none"
          >
            {/* Eyebrow */}
            <div className="text-[10px] tracking-[0.25em] text-mist/70 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              NeoMinds Tech Hub
            </div>

            {/* Title / Wordmark */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[0.2em] text-gradient-silver mr-[-0.2em] leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              TRINITY
            </h1>

            {/* Subtitle */}
            <p className="text-[12px] sm:text-[13px] text-silver/85 tracking-wider uppercase leading-relaxed font-sans max-w-xs drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              {BRAND.subtitle}
            </p>

            {/* Dates & Format */}
            <div className="text-[11px] text-mist/85 tracking-widest uppercase font-mono drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              {BRAND.dates}
            </div>

            {/* Slide to Register CTA */}
            <div className="w-full max-w-[280px] mt-24 select-none">
              <SlideToConfirm
                text="Slide to Reserve Seat"
                successText="✓ Redirecting you…"
                height={50}
                onConfirm={() => {
                  return new Promise<void>((resolve) => {
                    setTimeout(() => {
                      document.getElementById("register")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      resolve();
                    }, 800);
                  });
                }}
              />
            </div>
          </motion.div>
        </div>
        <Nav />
      </section>

      <Why />
      <VideoSection pageLoading={loading} />
      <Mentors />
      <Schedule />
      <Pricing onSelect={handlePick} />
      <Registration selectedPlan={selectedPlan} onComplete={(d) => setConfirmedName(d.fullName)} />
      <Footer />
      {confirmedName && <Confirmation name={confirmedName} onClose={() => setConfirmedName(null)} />}
      <WhatsApp />
      <CrewAIChatBox />
    </main>
  );
}
