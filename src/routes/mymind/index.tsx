import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import Lenis from "lenis";
import { MymindNav } from "@/components/mymind/MymindNav";
import { MymindHero } from "@/components/mymind/MymindHero";
import { MymindIntroVideo } from "@/components/mymind/MymindIntroVideo";
import { MymindManifesto } from "@/components/mymind/MymindManifesto";
import { MymindSmartBookmarking } from "@/components/mymind/MymindSmartBookmarking";
import { MymindAI } from "@/components/mymind/MymindAI";
import { MymindSearch } from "@/components/mymind/MymindSearch";
import { MymindFeatures } from "@/components/mymind/MymindFeatures";
import { MymindUseCases } from "@/components/mymind/MymindUseCases";
import { MymindExtensions } from "@/components/mymind/MymindExtensions";
import { MymindFooter } from "@/components/mymind/MymindFooter";

export const Route = createFileRoute("/mymind/")({
  head: () => ({
    meta: [
      { title: "mymind — Remember everything. Organize nothing." },
      {
        name: "description",
        content:
          "All your notes, bookmarks, inspiration, articles and images in one single, private place. Enhanced with AI.",
      },
      { property: "og:title", content: "mymind — Remember everything. Organize nothing." },
      {
        property: "og:description",
        content:
          "All your notes, bookmarks, inspiration, articles and images in one single, private place.",
      },
    ],
  }),
  component: MymindPage,
});

function MymindPage() {
  // Override dark theme body background
  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    const prevColor = document.body.style.color;
    document.body.style.backgroundColor = "#ffffff";
    document.body.style.color = "#24272D";
    return () => {
      document.body.style.backgroundColor = prevBg;
      document.body.style.color = prevColor;
    };
  }, []);

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let rafId: number;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{
        background: "#ffffff",
        color: "#24272D",
        fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <MymindNav />
      <MymindHero />
      <MymindIntroVideo />
      <MymindManifesto />
      <MymindSmartBookmarking />
      <MymindAI />
      <MymindSearch />
      <MymindFeatures />
      <MymindUseCases />
      <MymindExtensions />
      <MymindFooter />
    </div>
  );
}
