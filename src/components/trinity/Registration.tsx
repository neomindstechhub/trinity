import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORIES, PLANS, SESSIONS, type Session, type PlanId } from "@/lib/trinity";
import { SlideToConfirm } from "./SlideToConfirm";

/* ─── Theme tokens ───────────────────────────────────────────────────────── */
const T = {
  brand:       "#F05A3A",
  brandDark:   "#C9421F",
  cardBg:      "rgba(245,243,240,0.97)",
  heroBg:      "linear-gradient(135deg, #E8C4B0 0%, #D4906A 45%, #B85040 100%)",
  inputBg:     "#ffffff",
  inputBorder: "#e2dbd5",
  inputFocus:  "#F05A3A",
  textPrimary: "#1a1410",
  textSub:     "#6b5f57",
  textMuted:   "#a09389",
  divider:     "#ede7e1",
  selBg:       "rgba(240,90,58,0.06)",
  selBorder:   "#F05A3A",
};

/* ─── Types ──────────────────────────────────────────────────────────────── */
type TeamMember = { name: string; email: string };
type FormState = {
  plan: PlanId;
  session: Session;
  fullName: string;
  email: string;
  phone: string;
  category: string;
  institution: string;
  team: TeamMember[];
  consent: boolean;
};

const empty: FormState = {
  plan: "individual",
  session: "morning",
  fullName: "",
  email: "",
  phone: "",
  category: "",
  institution: "",
  team: [
    { name: "", email: "" },
    { name: "", email: "" },
    { name: "", email: "" },
  ],
  consent: false,
};

const saveToSheets = async (formData: FormState, paymentId: string) => {
  const webhookUrl = (import.meta.env.VITE_SHEETS_WEBHOOK_URL || "").trim();
  if (!webhookUrl || webhookUrl.includes("insert_your_script_url_here")) {
    console.warn("VITE_SHEETS_WEBHOOK_URL is not set or placeholder is used.");
    return;
  }

  const payload = {
    timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    paymentId: paymentId,
    plan: formData.plan === "team" ? "Team of 4" : "Individual",
    session: formData.session,
    fullName: formData.fullName,
    email: formData.email,
    phone: formData.phone,
    category: formData.category,
    institution: formData.institution,
    teamMembers: formData.plan === "team"
      ? formData.team.map((m) => `${m.name} (${m.email})`).join(", ")
      : "",
  };

  try {
    await fetch(webhookUrl, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    console.log("Form data sent to Sheets successfully");
  } catch (error) {
    console.error("Error sending form data to Sheets:", error);
  }
};

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }
    if ((window as any).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

/* ─── Registration ───────────────────────────────────────────────────────── */
export function Registration({
  selectedPlan,
  onComplete,
}: {
  selectedPlan: PlanId | null;
  onComplete: (data: FormState) => void;
}) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(empty);

  useMemo(() => {
    if (selectedPlan && selectedPlan !== data.plan) {
      setData((d) => ({ ...d, plan: selectedPlan }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPlan]);

  const plan = PLANS.find((p) => p.id === data.plan)!;
  const isTeam = data.plan === "team";

  const step0Valid = !!data.plan && !!data.session;
  const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const phoneOk = (p: string) => /^\d{10}$/.test(p.replace(/\D/g, ""));
  const step1Valid =
    data.fullName.trim().length > 1 &&
    emailOk(data.email) &&
    phoneOk(data.phone) &&
    !!data.category &&
    data.institution.trim().length > 1 &&
    (!isTeam || data.team.every((m) => m.name.trim() && emailOk(m.email)));
  const step2Valid = data.consent;

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  const handleSubmit = async () => {
    if (!step2Valid) return;

    const keyId = (import.meta.env.VITE_RAZORPAY_KEY_ID || "").trim();
    if (!keyId || keyId.includes("insert_your_key_here")) {
      alert("Razorpay Key ID is not configured in .env file. Please check VITE_RAZORPAY_KEY_ID.");
      return;
    }

    const loaded = await loadRazorpayScript();
    if (!loaded) {
      alert("Razorpay SDK is not loaded. Please check your internet connection.");
      return;
    }

    const options = {
      key: keyId,
      amount: plan.price * 100, // in paisa
      currency: "INR",
      name: "NeoMinds Tech Hub",
      description: `${plan.name} Pass - Trinity Bootcamp`,
      image: "/logo.PNG",
      handler: async function (response: any) {
        try {
          await saveToSheets(data, response.razorpay_payment_id);
        } catch (err) {
          console.error("Error in sheets integration:", err);
        }
        onComplete(data);
      },
      prefill: {
        name: data.fullName,
        email: data.email,
        contact: data.phone,
      },
      notes: {
        plan: data.plan,
        session: data.session,
        category: data.category,
        institution: data.institution,
      },
      theme: {
        color: "#F05A3A",
      },
      modal: {
        ondismiss: function () {
          console.log("Payment window closed by user");
        }
      }
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  const stepValid = step === 0 ? step0Valid : step === 1 ? step1Valid : step2Valid;

  return (
    <section id="register" className="relative px-4 py-16 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-2xl">

        {/* Card */}
        <div
          className="overflow-hidden rounded-3xl shadow-[0_32px_80px_rgba(0,0,0,0.45),0_0_0_1px_rgba(232,196,176,0.25)]"
          style={{ background: T.cardBg, backdropFilter: "blur(24px)" }}
        >

          {/* ── Gradient hero header ── */}
          <div
            className="relative px-5 pb-7 pt-8 sm:px-10 sm:pb-10 sm:pt-11"
            style={{ background: T.heroBg }}
          >
            {/* Noise texture overlay for depth */}
            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
              }}
            />
            <div className="relative z-10">
              <div
                className="mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1"
                style={{ background: "rgba(255,255,255,0.25)", backdropFilter: "blur(8px)" }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                <span className="text-[10px] font-semibold tracking-[0.22em] text-white/90">REGISTRATION</span>
              </div>
              <h2
                className="font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl"
                style={{ textShadow: "0 2px 12px rgba(90,30,10,0.3)" }}
              >
                Lock your seat<br className="hidden sm:block" /> in 60 seconds.
              </h2>
              <p className="mt-2 text-sm text-white/70">
                Three days · Three mentors · One future — 17–19 July 2026
              </p>
            </div>
          </div>

          {/* ── Form body ── */}
          <div className="px-5 pb-7 pt-6 sm:px-10 sm:pb-10">

            {/* Step indicators */}
            <Steps step={step} />

            {/* Step content */}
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

            {/* Navigation */}
            <div className="mt-8 flex flex-col-reverse gap-4 items-center sm:flex-row sm:justify-between border-t pt-6" style={{ borderColor: T.divider }}>
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="text-[13px] font-medium transition-colors disabled:opacity-30 w-full sm:w-auto text-center py-2"
                style={{ color: T.textSub }}
                onMouseEnter={(e) => (e.currentTarget.style.color = T.brand)}
                onMouseLeave={(e) => (e.currentTarget.style.color = T.textSub)}
              >
                ← Back
              </button>

              {step < 2 ? (
                <button
                  onClick={() => setStep((s) => s + 1)}
                  disabled={!stepValid}
                  className="group relative overflow-hidden rounded-full px-7 py-2.5 text-[13px] font-semibold text-white transition-all hover:scale-[1.03] hover:shadow-lg disabled:opacity-40 disabled:hover:scale-100 w-full sm:w-auto text-center"
                  style={{
                    background: `linear-gradient(135deg, ${T.brand} 0%, ${T.brandDark} 100%)`,
                    boxShadow: `0 4px 20px rgba(240,90,58,0.35)`,
                  }}
                >
                  <span className="relative z-10">Continue →</span>
                </button>
              ) : (
                <div className={`w-full sm:max-w-[300px] transition-opacity ${!step2Valid ? "opacity-40 pointer-events-none" : ""}`}>
                  <SlideToConfirm
                    text={`Slide to Pay ₹${plan.price} & Register`}
                    successText="✓ Registration Submitted!"
                    height={50}
                    variant="light"
                    onConfirm={handleSubmit}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── StepWrap ───────────────────────────────────────────────────────────── */
function StepWrap({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Steps indicator ────────────────────────────────────────────────────── */
function Steps({ step }: { step: number }) {
  const labels = ["Plan", "Details", "Review"];
  return (
    <div className="flex items-center gap-2">
      {labels.map((l, i) => {
        const done   = i < step;
        const active = i === step;
        return (
          <div key={l} className="flex flex-1 items-center gap-2">
            {/* Circle */}
            <div
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold transition-all duration-300"
              style={{
                background: active ? T.brand : done ? T.brand : T.divider,
                color: active || done ? "#fff" : T.textMuted,
                boxShadow: active ? `0 0 0 4px rgba(240,90,58,0.18)` : "none",
              }}
            >
              {done ? "✓" : i + 1}
            </div>
            {/* Label */}
            <span
              className="hidden text-[12px] font-semibold sm:block transition-colors"
              style={{ color: active ? T.textPrimary : done ? T.brand : T.textMuted }}
            >
              {l}
            </span>
            {/* Connector */}
            {i < labels.length - 1 && (
              <div
                className="relative ml-1 h-[2px] flex-1 overflow-hidden rounded-full sm:ml-2"
                style={{ background: T.divider }}
              >
                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                  style={{ width: done ? "100%" : "0%", background: T.brand }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ─── Step 0 — Plan & Mode ───────────────────────────────────────────────── */
function Step0({
  data,
  update,
}: {
  data: FormState;
  update: <K extends keyof FormState>(k: K, v: FormState[K]) => void;
}) {
  return (
    <div className="grid gap-7">
      {/* Plan */}
      <div>
        <FieldLabel>Choose your plan</FieldLabel>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {PLANS.map((p) => {
            const active = data.plan === p.id;
            return (
              <button
                key={p.id}
                onClick={() => update("plan", p.id)}
                className="relative rounded-2xl p-5 text-left transition-all duration-200"
                style={{
                  background: active ? T.selBg : "#ffffff",
                  border: `1.5px solid ${active ? T.selBorder : T.inputBorder}`,
                  boxShadow: active ? `0 0 0 3px rgba(240,90,58,0.1)` : "0 1px 4px rgba(0,0,0,0.06)",
                }}
              >
                {p.bestValue && (
                  <span
                    className="absolute right-4 top-4 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
                    style={{ background: T.brand }}
                  >
                    BEST VALUE
                  </span>
                )}
                <div className="flex items-baseline justify-between gap-2 pr-20">
                  <span className="font-display text-base font-bold" style={{ color: T.textPrimary }}>{p.name}</span>
                  <span className="font-display text-xl font-bold" style={{ color: active ? T.brand : T.textPrimary }}>
                    ₹{p.price}
                  </span>
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed" style={{ color: T.textSub }}>{p.blurb}</p>
                {active && (
                  <ul className="mt-3 grid gap-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-[12px]" style={{ color: T.textSub }}>
                        <span className="text-[10px]" style={{ color: T.brand }}>✓</span> {f}
                      </li>
                    ))}
                  </ul>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Session */}
      <div>
        <FieldLabel>Preferred session</FieldLabel>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {(Object.keys(SESSIONS) as Session[]).map((s) => {
            const active = data.session === s;
            return (
              <button
                key={s}
                onClick={() => update("session", s)}
                className="rounded-2xl p-5 text-left transition-all duration-200"
                style={{
                  background: active ? T.selBg : "#ffffff",
                  border: `1.5px solid ${active ? T.selBorder : T.inputBorder}`,
                  boxShadow: active ? `0 0 0 3px rgba(240,90,58,0.1)` : "0 1px 4px rgba(0,0,0,0.06)",
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: active ? `${T.brand}18` : "#f5f5f5", border: `1px solid ${active ? T.brand + "40" : "#e2dbd5"}` }}
                  >
                    {s === "morning" ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke={active ? T.brand : T.textMuted} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                        <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke={active ? T.brand : T.textMuted} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                      </svg>
                    )}
                  </span>
                  <span className="font-display text-base font-bold" style={{ color: T.textPrimary }}>
                    {SESSIONS[s].label}
                  </span>
                </div>
                <p className="mt-2 text-[13px] font-semibold" style={{ color: active ? T.brand : T.textSub }}>
                  {SESSIONS[s].time}
                </p>
              </button>
            );
          })}
        </div>
        {/* Hybrid note */}
        <div
          className="mt-3 flex items-start gap-2 rounded-xl px-4 py-3 text-[12px]"
          style={{ background: "rgba(240,90,58,0.05)", border: `1px solid rgba(240,90,58,0.18)`, color: T.textSub }}
        >
          <span className="mt-0.5 shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke={T.brand} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
            </svg>
          </span>
          <span>
            <strong style={{ color: T.textPrimary }}>Hybrid mode</strong> — attend online via Google Meet or in-person at our Hyderabad venue. Both options available for your chosen session.
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── Step 1 — Details ───────────────────────────────────────────────────── */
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
        <PhoneField value={data.phone} onChange={(v) => update("phone", v)} />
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
      </div>

      {isTeam && (
        <div
          className="rounded-2xl p-5"
          style={{ background: "rgba(240,90,58,0.04)", border: `1.5px solid rgba(240,90,58,0.18)` }}
        >
          <p className="text-[11px] font-bold tracking-[0.2em]" style={{ color: T.brand }}>
            TEAM MEMBERS · 3 additional seats
          </p>
          <div className="mt-4 grid gap-4">
            {data.team.map((m, idx) => (
              <div key={idx} className="grid gap-3 sm:grid-cols-2">
                <Field
                  label={`Member ${idx + 2} — Name`}
                  value={m.name}
                  onChange={(v) => {
                    const next = [...data.team];
                    next[idx] = { ...next[idx], name: v };
                    update("team", next);
                  }}
                />
                <Field
                  label={`Member ${idx + 2} — Email`}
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

/* ─── Step 2 — Review ────────────────────────────────────────────────────── */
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
      {/* Summary card */}
      <div
        className="rounded-2xl p-6"
        style={{ background: "#ffffff", border: `1.5px solid ${T.divider}` }}
      >
        <p className="text-[11px] font-bold tracking-[0.22em]" style={{ color: T.textMuted }}>BOOKING SUMMARY</p>
        <dl className="mt-4 grid gap-3">
          <Sum k="Plan"        v={data.plan === "team" ? "Team of 4" : "Individual"} />
          <Sum k="Session"     v={`${SESSIONS[data.session].label} · ${SESSIONS[data.session].time}`} />
          <Sum k="Mode"        v="Hybrid (Online + Offline)" />
          <Sum k="Name"        v={data.fullName} />
          <Sum k="Email"       v={data.email} />
          <Sum k="Phone"       v={`+91 ${data.phone}`} />
          <Sum k="Category"    v={data.category} />
          <Sum k="Institution" v={data.institution} />
        </dl>

        {/* Total */}
        <div
          className="mt-5 flex items-center justify-between rounded-xl px-4 py-3"
          style={{ background: "rgba(240,90,58,0.06)", border: `1px solid rgba(240,90,58,0.2)` }}
        >
          <span className="text-[12px] font-bold tracking-[0.2em]" style={{ color: T.brand }}>TOTAL DUE</span>
          <span className="font-display text-3xl font-bold" style={{ color: T.brand }}>₹{total}</span>
        </div>
      </div>

      {/* Consent */}
      <label
        className="flex cursor-pointer items-start gap-3 rounded-2xl p-4 transition-colors"
        style={{
          background: data.consent ? "rgba(240,90,58,0.04)" : "#ffffff",
          border: `1.5px solid ${data.consent ? "rgba(240,90,58,0.3)" : T.inputBorder}`,
        }}
      >
        <div className="relative mt-0.5 shrink-0">
          <input
            type="checkbox"
            checked={data.consent}
            onChange={(e) => update("consent", e.target.checked)}
            className="sr-only"
          />
          <div
            className="flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all"
            style={{
              background: data.consent ? T.brand : "#ffffff",
              borderColor: data.consent ? T.brand : T.inputBorder,
            }}
          >
            {data.consent && <span className="text-[10px] font-bold text-white">✓</span>}
          </div>
        </div>
        <span className="text-[13px] leading-relaxed" style={{ color: T.textSub }}>
          I agree to the Trinity Bootcamp terms and consent to being contacted about my registration and joining details.
        </span>
      </label>
    </div>
  );
}

/* ─── Shared primitives ──────────────────────────────────────────────────── */
function Sum({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="shrink-0 text-[12px] font-medium" style={{ color: T.textMuted }}>{k}</dt>
      <div className="h-px flex-1" style={{ background: T.divider }} />
      <dd className="max-w-[55%] truncate text-right text-[13px] font-medium" style={{ color: T.textPrimary }}>
        {v || "—"}
      </dd>
    </div>
  );
}

function PhoneField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [focused, setFocused] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
    onChange(digits);
  };
  return (
    <label className="block">
      <span
        className="block text-[11px] font-semibold tracking-[0.12em] transition-colors"
        style={{ color: focused ? T.brand : T.textMuted }}
      >
        PHONE
      </span>
      <div
        className="mt-1.5 flex overflow-hidden rounded-xl transition-all"
        style={{
          border: `1.5px solid ${focused ? T.inputFocus : T.inputBorder}`,
          background: T.inputBg,
          boxShadow: focused ? `0 0 0 3px rgba(240,90,58,0.12)` : "0 1px 3px rgba(0,0,0,0.06)",
        }}
      >
        {/* Country code */}
        <div
          className="flex shrink-0 items-center gap-1.5 border-r px-3 py-2.5 text-[14px] font-semibold select-none"
          style={{
            borderColor: focused ? T.inputFocus : T.inputBorder,
            color: T.textPrimary,
            background: "#f9f7f5",
          }}
        >
          <svg width="20" height="14" viewBox="0 0 20 14" className="rounded-sm shrink-0">
            <rect width="20" height="4.67" y="0"    fill="#FF9933" />
            <rect width="20" height="4.67" y="4.67" fill="#ffffff" />
            <rect width="20" height="4.67" y="9.33" fill="#138808" />
            <circle cx="10" cy="7" r="1.6" fill="none" stroke="#000080" strokeWidth="0.5" />
            <circle cx="10" cy="7" r="0.4" fill="#000080" />
          </svg>
          +91
        </div>
        {/* 10-digit input */}
        <input
          type="tel"
          inputMode="numeric"
          maxLength={10}
          value={value}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="10-digit number"
          className="flex-1 bg-transparent px-3 py-2.5 text-[14px] outline-none"
          style={{ color: T.textPrimary }}
        />
        {/* Character count */}
        <div
          className="flex shrink-0 items-center pr-3 text-[11px] tabular-nums"
          style={{ color: value.length === 10 ? T.brand : T.textMuted }}
        >
          {value.length}/10
        </div>
      </div>
    </label>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[12px] font-bold tracking-[0.08em]" style={{ color: T.textPrimary }}>
      {children}
    </p>
  );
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
  const [focused, setFocused] = useState(false);
  return (
    <label className={`block ${className ?? ""}`}>
      <span
        className="block text-[11px] font-semibold tracking-[0.12em] transition-colors"
        style={{ color: focused ? T.brand : T.textMuted }}
      >
        {label.toUpperCase()}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="mt-1.5 w-full rounded-xl px-4 py-2.5 text-[14px] outline-none transition-all"
        style={{
          background: T.inputBg,
          border: `1.5px solid ${focused ? T.inputFocus : T.inputBorder}`,
          color: T.textPrimary,
          boxShadow: focused ? `0 0 0 3px rgba(240,90,58,0.12)` : "0 1px 3px rgba(0,0,0,0.06)",
        }}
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
  const [focused, setFocused] = useState(false);
  return (
    <label className="block">
      <span
        className="block text-[11px] font-semibold tracking-[0.12em] transition-colors"
        style={{ color: focused ? T.brand : T.textMuted }}
      >
        {label.toUpperCase()}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="mt-1.5 w-full rounded-xl px-4 py-2.5 text-[14px] outline-none transition-all appearance-none"
        style={{
          background: T.inputBg,
          border: `1.5px solid ${focused ? T.inputFocus : T.inputBorder}`,
          color: value ? T.textPrimary : T.textMuted,
          boxShadow: focused ? `0 0 0 3px rgba(240,90,58,0.12)` : "0 1px 3px rgba(0,0,0,0.06)",
        }}
      >
        <option value="" disabled style={{ color: T.textMuted }}>Select…</option>
        {options.map((o) => (
          <option key={o} value={o} style={{ color: T.textPrimary, background: "#fff" }}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
