import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Nav } from "@/components/trinity/Nav";
import { Hero } from "@/components/trinity/Hero";
import { Mentors } from "@/components/trinity/Mentors";
import { Why } from "@/components/trinity/Why";
import { Schedule } from "@/components/trinity/Schedule";
import { Pricing } from "@/components/trinity/Pricing";
import { Registration } from "@/components/trinity/Registration";
import { Confirmation } from "@/components/trinity/Confirmation";
import { Footer } from "@/components/trinity/Footer";
import { Loader } from "@/components/trinity/Loader";
import type { PlanId } from "@/lib/trinity";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Trinity Bootcamp — 3 Minds · 3 Days · One Future" },
      {
        name: "description",
        content:
          "Trinity Bootcamp by NeoMinds Tech Hub. Three mentors, three days, three AI tools — converging into one future. 10–12 July 2026.",
      },
      { property: "og:title", content: "Trinity Bootcamp — 3 Minds · 3 Days · One Future" },
      {
        property: "og:description",
        content: "A premium three-day AI bootcamp by NeoMinds Tech Hub. 10–12 July 2026.",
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
    <main className="relative min-h-screen bg-[#040608] text-white-soft grain vignette">
      <Loader show={loading} />
      <Nav />
      <Hero />
      <Mentors />
      <Why />
      <Schedule />
      <Pricing onSelect={handlePick} />
      <Registration selectedPlan={selectedPlan} onComplete={(d) => setConfirmedName(d.fullName)} />
      <Footer />
      {confirmedName && <Confirmation name={confirmedName} />}
    </main>
  );
}
