import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { type MouseEvent, useRef } from "react";
import { PLANS, type PlanId } from "@/lib/trinity";
import { SectionHeader } from "./Mentors";

function PricingCard({
  plan,
  i,
  onSelect,
}: {
  plan: (typeof PLANS)[number];
  i: number;
  onSelect: (id: PlanId) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-60, 60], [6, -6]), { stiffness: 100, damping: 16 });
  const ry = useSpring(useTransform(mx, [-60, 60], [-6, 6]), { stiffness: 100, damping: 16 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };
  const handleLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: i * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={`group relative h-full rounded-2xl glass-strong luminous-border ${plan.bestValue ? "pillar-border-3" : "pillar-border-2"} p-6 sm:p-8`}
      >
        {/* Radial accent glow in plan colour */}
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: plan.bestValue
              ? "radial-gradient(400px circle at 50% 30%, rgba(66,133,244,0.12), transparent 60%)"
              : "radial-gradient(400px circle at 50% 30%, rgba(217,119,87,0.12), transparent 60%)",
          }}
        />

        {plan.bestValue && (
          <div className="absolute -top-3 left-6 rounded-full bg-white px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-black">
            BEST VALUE
          </div>
        )}

        <div className="flex items-baseline justify-between gap-3">
          <div className="font-display text-xl text-white sm:text-2xl">{plan.name}</div>
          <div className="font-display text-3xl text-gradient-silver sm:text-4xl">₹{plan.price}</div>
        </div>
        <p className="mt-3 text-[13px] text-mist sm:text-[14px]">{plan.blurb}</p>

        <ul className="mt-6 space-y-2.5 sm:mt-7">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-[13px] text-silver sm:text-[13.5px]">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/60" />
              {f}
            </li>
          ))}
        </ul>

        <button
          onClick={() => onSelect(plan.id)}
          className={`mt-7 w-full rounded-full py-3 text-sm font-medium transition-transform hover:scale-[1.02] sm:mt-8 ${
            plan.bestValue ? "bg-white text-black" : "glass-strong text-white"
          }`}
        >
          Choose {plan.name}
        </button>

        {/* Bottom edge glow in plan colour */}
        <div
          className="pointer-events-none absolute -bottom-px left-8 right-8 h-px"
          style={{
            background: plan.bestValue
              ? "linear-gradient(90deg, transparent, rgba(66,133,244,0.7), transparent)"
              : "linear-gradient(90deg, transparent, rgba(217,119,87,0.6), transparent)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export function Pricing({ onSelect }: { onSelect: (plan: PlanId) => void }) {
  return (
    <section id="pricing" className="relative px-4 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="PRICING" title="Premium access. Honest price." />

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2">
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.id} plan={plan} i={i} onSelect={onSelect} />
          ))}
        </div>
      </div>
    </section>
  );
}
