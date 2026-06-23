import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORIES, PLANS, type Mode, type PlanId } from "@/lib/trinity";
import { SectionHeader } from "./Mentors";

type TeamMember = { name: string; email: string };
type FormState = {
  plan: PlanId;
  mode: Mode;
  fullName: string;
  email: string;
  phone: string;
  category: string;
  institution: string;
  city: string;
  team: TeamMember[];
  consent: boolean;
};

const empty: FormState = {
  plan: "individual",
  mode: "online",
  fullName: "",
  email: "",
  phone: "",
  category: "",
  institution: "",
  city: "",
  team: [
    { name: "", email: "" },
    { name: "", email: "" },
    { name: "", email: "" },
  ],
  consent: false,
};

export function Registration({
  selectedPlan,
  onComplete,
}: {
  selectedPlan: PlanId | null;
  onComplete: (data: FormState) => void;
}) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(empty);

  // Sync selectedPlan from pricing card click
  useMemo(() => {
    if (selectedPlan && selectedPlan !== data.plan) {
      setData((d) => ({ ...d, plan: selectedPlan }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPlan]);

  const plan = PLANS.find((p) => p.id === data.plan)!;
  const isTeam = data.plan === "team";

  const step0Valid = !!data.plan && !!data.mode;
  const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const phoneOk = (p: string) => /^\d{10}$/.test(p.replace(/\D/g, ""));
  const step1Valid =
    data.fullName.trim().length > 1 &&
    emailOk(data.email) &&
    phoneOk(data.phone) &&
    !!data.category &&
    data.institution.trim().length > 1 &&
    (data.mode === "online" || data.city.trim().length > 1) &&
    (!isTeam || data.team.every((m) => m.name.trim() && emailOk(m.email)));
  const step2Valid = data.consent;

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  const handleSubmit = () => {
    if (!step2Valid) return;
    onComplete(data);
  };

  return (
    <section id="register" className="relative px-6 py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeader eyebrow="REGISTRATION" title="Lock your seat in 60 seconds." />

        <div className="mt-12 rounded-2xl glass-strong luminous-border p-6 sm:p-8">
          <Steps step={step} />
          <div className="mt-8">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <StepWrap key="s0">
                  <Step0 data={data} update={update} />
                </StepWrap>
              )}
              {step === 1 && (
                <StepWrap key="s1">
                  <Step1 data={data} update={update} isTeam={isTeam} />
                </StepWrap>
              )}
              {step === 2 && (
                <StepWrap key="s2">
                  <Step2 data={data} update={update} total={plan.price} />
                </StepWrap>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="text-[13px] text-mist transition-colors hover:text-white disabled:opacity-30"
            >
              ← Back
            </button>
            {step < 2 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                disabled={step === 0 ? !step0Valid : !step1Valid}
                className="rounded-full bg-white px-6 py-2.5 text-[13px] font-medium text-black transition-all hover:scale-[1.03] disabled:opacity-40 disabled:hover:scale-100"
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!step2Valid}
                className="rounded-full bg-white px-6 py-2.5 text-[13px] font-medium text-black transition-all hover:scale-[1.03] disabled:opacity-40 disabled:hover:scale-100"
              >
                Pay ₹{plan.price} & Register
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepWrap({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 14 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -14 }}
      transition={{ duration: 0.35 }}
    >
      {children}
    </motion.div>
  );
}

function Steps({ step }: { step: number }) {
  const labels = ["Plan", "Details", "Review"];
  return (
    <div className="flex items-center gap-3">
      {labels.map((l, i) => (
        <div key={l} className="flex flex-1 items-center gap-3">
          <div
            className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-semibold transition-colors ${
              i <= step ? "bg-white text-black" : "glass text-mist"
            }`}
          >
            {i + 1}
          </div>
          <span className={`text-[12px] ${i === step ? "text-white" : "text-mist"}`}>{l}</span>
          {i < labels.length - 1 && <div className="ml-2 h-px flex-1 bg-white/10" />}
        </div>
      ))}
    </div>
  );
}

function Step0({
  data,
  update,
}: {
  data: FormState;
  update: <K extends keyof FormState>(k: K, v: FormState[K]) => void;
}) {
  return (
    <div className="grid gap-6">
      <div>
        <Label>Plan</Label>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {PLANS.map((p) => (
            <button
              key={p.id}
              onClick={() => update("plan", p.id)}
              className={`rounded-xl p-4 text-left transition-all ${
                data.plan === p.id ? "glass-strong luminous-border" : "glass hover:bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="font-display text-base text-white">{p.name}</div>
                <div className="font-display text-lg text-silver">₹{p.price}</div>
              </div>
              <div className="mt-1 text-[12px] text-mist">{p.blurb}</div>
            </button>
          ))}
        </div>
      </div>
      <div>
        <Label>Mode</Label>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {(["online", "offline"] as const).map((m) => (
            <button
              key={m}
              onClick={() => update("mode", m)}
              className={`rounded-xl p-4 text-left capitalize transition-all ${
                data.mode === m ? "glass-strong luminous-border" : "glass hover:bg-white/[0.04]"
              }`}
            >
              <div className="font-display text-base text-white">{m}</div>
              <div className="mt-1 text-[12px] text-mist">
                {m === "online" ? "Join live from anywhere." : "Be in the room with the mentors."}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step1({
  data,
  update,
  isTeam,
}: {
  data: FormState;
  update: <K extends keyof FormState>(k: K, v: FormState[K]) => void;
  isTeam: boolean;
}) {
  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" value={data.fullName} onChange={(v) => update("fullName", v)} />
        <Field label="Email" type="email" value={data.email} onChange={(v) => update("email", v)} />
        <Field label="Phone (+91)" value={data.phone} onChange={(v) => update("phone", v)} placeholder="10-digit number" />
        <SelectField
          label="Category"
          value={data.category}
          onChange={(v) => update("category", v)}
          options={CATEGORIES as unknown as string[]}
        />
        <Field
          label="Institution / Company"
          value={data.institution}
          onChange={(v) => update("institution", v)}
          className="sm:col-span-2"
        />
        {data.mode === "offline" && (
          <Field label="City" value={data.city} onChange={(v) => update("city", v)} className="sm:col-span-2" />
        )}
      </div>

      {isTeam && (
        <div className="rounded-xl glass p-4">
          <div className="text-[11px] tracking-[0.2em] text-mist">TEAM MEMBERS · 3 more</div>
          <div className="mt-3 grid gap-3">
            {data.team.map((m, idx) => (
              <div key={idx} className="grid gap-3 sm:grid-cols-2">
                <Field
                  label={`Member ${idx + 2} Name`}
                  value={m.name}
                  onChange={(v) => {
                    const next = [...data.team];
                    next[idx] = { ...next[idx], name: v };
                    update("team", next);
                  }}
                />
                <Field
                  label={`Member ${idx + 2} Email`}
                  type="email"
                  value={m.email}
                  onChange={(v) => {
                    const next = [...data.team];
                    next[idx] = { ...next[idx], email: v };
                    update("team", next);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Step2({
  data,
  update,
  total,
}: {
  data: FormState;
  update: <K extends keyof FormState>(k: K, v: FormState[K]) => void;
  total: number;
}) {
  return (
    <div className="grid gap-5">
      <div className="rounded-xl glass p-5">
        <div className="text-[11px] tracking-[0.2em] text-mist">SUMMARY</div>
        <dl className="mt-3 grid gap-2 text-[14px]">
          <Sum k="Plan" v={data.plan === "team" ? "Team of 4" : "Individual"} />
          <Sum k="Mode" v={data.mode} />
          <Sum k="Name" v={data.fullName} />
          <Sum k="Email" v={data.email} />
          <Sum k="Phone" v={`+91 ${data.phone}`} />
          <Sum k="Category" v={data.category} />
          <Sum k="Institution" v={data.institution} />
          {data.mode === "offline" && <Sum k="City" v={data.city} />}
        </dl>
        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-[12px] tracking-[0.2em] text-mist">TOTAL</span>
          <span className="font-display text-3xl text-gradient-silver">₹{total}</span>
        </div>
      </div>
      <label className="flex items-start gap-3 text-[13px] text-mist">
        <input
          type="checkbox"
          checked={data.consent}
          onChange={(e) => update("consent", e.target.checked)}
          className="mt-1 h-4 w-4 accent-white"
        />
        <span>
          I agree to the Trinity Bootcamp terms and consent to being contacted about my registration and joining
          details.
        </span>
      </label>
    </div>
  );
}

function Sum({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-mist capitalize">{k}</dt>
      <dd className="truncate text-silver text-right">{v || "—"}</dd>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-[11px] tracking-[0.2em] text-mist">{children}</div>;
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="text-[11px] tracking-[0.18em] text-mist">{label.toUpperCase()}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-lg glass px-3.5 py-2.5 text-[14px] text-white placeholder:text-mist/50 outline-none focus:border-white/30 focus:bg-white/[0.04]"
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="text-[11px] tracking-[0.18em] text-mist">{label.toUpperCase()}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-lg glass px-3.5 py-2.5 text-[14px] text-white outline-none focus:border-white/30"
      >
        <option value="" disabled>Select…</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#0A0D12]">
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
