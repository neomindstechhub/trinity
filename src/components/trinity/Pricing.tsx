import { motion } from "framer-motion";
import { PLANS, type PlanId } from "@/lib/trinity";
import { SectionHeader } from "./Mentors";

export function Pricing({ onSelect }: { onSelect: (plan: PlanId) => void }) {
  return (
    <section id="pricing" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="PRICING" title="Premium access. Honest price." />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`group relative rounded-2xl p-8 transition-all ${
                plan.bestValue ? "glass-strong luminous-border" : "glass"
              }`}
            >
              {plan.bestValue && (
                <div className="absolute -top-3 left-8 rounded-full bg-white px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-black">
                  BEST VALUE
                </div>
              )}
              <div className="flex items-baseline justify-between">
                <div className="font-display text-2xl text-white">{plan.name}</div>
                <div className="font-display text-4xl text-gradient-silver">
                  ₹{plan.price}
                </div>
              </div>
              <p className="mt-3 text-[14px] text-mist">{plan.blurb}</p>

              <ul className="mt-7 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[13.5px] text-silver">
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-white/60" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onSelect(plan.id)}
                className={`mt-8 w-full rounded-full py-3 text-sm font-medium transition-transform hover:scale-[1.02] ${
                  plan.bestValue
                    ? "bg-white text-black"
                    : "glass-strong text-white"
                }`}
              >
                Choose {plan.name}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
