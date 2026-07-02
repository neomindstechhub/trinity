import { BRAND } from "@/lib/trinity";

/* ── Brand SVG icons ───────────────────────────────────────────────────────── */

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <defs>
        <radialGradient id="ft-ig-bg" cx="30%" cy="105%" r="130%">
          <stop offset="0%"   stopColor="#FED373" />
          <stop offset="20%"  stopColor="#F15245" />
          <stop offset="50%"  stopColor="#D92E7F" />
          <stop offset="75%"  stopColor="#9B36B7" />
          <stop offset="100%" stopColor="#515BD4" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ft-ig-bg)" />
      <circle cx="12" cy="12" r="4.3" stroke="white" strokeWidth="1.6" />
      <circle cx="17.1" cy="6.9" r="1.1" fill="white" />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        fill="white"
        d="M15.2 8.4h-1.8c-.4 0-.4.2-.4.6v1.4h2.2l-.3 2.4h-1.9V20h-2.8v-7.2H8.8V10.4h1.4V9c0-2 1.1-3.2 3.1-3.2.9 0 2.1.1 2.1.1v2.5z"
      />
    </svg>
  );
}

function IconGmail() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5">
      <rect width="24" height="24" rx="4" fill="#fff" />
      {/* red left fold */}
      <path fill="#EA4335" d="M2 6.4V18a1 1 0 0 0 1 1h2V9.3L12 15l7-5.7V19h2a1 1 0 0 0 1-1V6.4L12 13 2 6.4z" />
      {/* blue top bar */}
      <path fill="#4285F4" d="M2 6.4L12 13l10-6.6A1 1 0 0 0 21 5H3a1 1 0 0 0-1 1.4z" />
      {/* green bottom-right */}
      <path fill="#34A853" d="M19 9.3V19h2a1 1 0 0 0 1-1V6.4L19 9.3z" />
      {/* yellow bottom-left */}
      <path fill="#FBBC05" d="M5 9.3V19H3a1 1 0 0 1-1-1V6.4L5 9.3z" />
    </svg>
  );
}

function IconGlobe() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.29 6.29l1.18-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z" />
    </svg>
  );
}

function IconMapPin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

/* ── Social data ───────────────────────────────────────────────────────────── */

const SOCIALS = [
  {
    name: "Instagram",
    handle: "@neomindstechhub",
    href: "https://www.instagram.com/neomindstechhub",
    hoverColor: "#E1306C",
    icon: <IconInstagram />,
  },
  {
    name: "Facebook",
    handle: "neomindstechhub",
    href: "https://www.facebook.com/neomindstechhub",
    hoverColor: "#1877F2",
    icon: <IconFacebook />,
  },
  {
    name: "Gmail",
    handle: "support@neomindstechhub.com",
    href: "mailto:support@neomindstechhub.com",
    hoverColor: "#EA4335",
    icon: <IconGmail />,
  },
  {
    name: "Website",
    handle: "neomindstechhub.com",
    href: "https://neomindstechhub.com",
    hoverColor: "#D97757",
    icon: <IconGlobe />,
  },
];

/* ── Component ─────────────────────────────────────────────────────────────── */

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden px-4 pb-10 pt-24 sm:px-6 sm:pb-14 sm:pt-32">

      {/* Tri-color top border */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, #FF4D4D 15%, #D97757 48%, #4285F4 82%, transparent)",
          opacity: 0.55,
        }}
      />

      {/* Ghost "TRINITY" shadow text */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span
          className="select-none font-display font-black leading-none"
          style={{
            fontSize: "clamp(72px, 24vw, 300px)",
            letterSpacing: "-0.03em",
            color: "rgba(255,255,255,0.018)",
            WebkitTextStroke: "1px rgba(255,255,255,0.055)",
            textShadow: [
              "3px  6px 18px rgba(255, 77, 77, 0.22)",
              "6px 12px 32px rgba(217,119, 87, 0.14)",
              "0px  0px 80px rgba( 66,133,244, 0.10)",
              "0px  2px  4px rgba(  0,  0,  0, 0.60)",
            ].join(", "),
          }}
        >
          TRINITY
        </span>
      </div>

      {/* Soft bottom vignette */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />

      {/* Pre-footer CTA */}
      <div className="relative z-10 mx-auto max-w-6xl pb-16 text-center sm:pb-24">
        <p className="text-[9px] font-semibold tracking-[0.45em] text-mist sm:text-[10px] sm:tracking-[0.5em]">
          BOOTCAMP · 24–26 JULY 2026
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold text-gradient-silver sm:text-5xl lg:text-6xl">
          Ready to build?
        </h2>
        <p className="mt-3 text-[13px] text-mist sm:text-[15px]">
          Three days. Three AI tools. One future.
        </p>
        <a
          href="#register"
          className="mt-8 inline-flex overflow-hidden rounded-full px-7 py-3 text-[13px] font-semibold text-white transition-all hover:scale-[1.03] hover:brightness-110 sm:px-8 sm:py-3.5 sm:text-sm"
          style={{ background: "linear-gradient(130deg, #FF4D4D 0%, #D97757 48%, #4285F4 100%)" }}
        >
          Reserve Your Seat →
        </a>
      </div>

      {/* Hairline */}
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="hairline" />
      </div>

      {/* Three-column grid */}
      <div className="relative z-10 mx-auto mt-10 grid max-w-6xl gap-10 sm:mt-12 md:grid-cols-3">

        {/* Brand */}
        <div>
          <img
            src="/neominds.png"
            alt="NeoMinds Tech Hub"
            className="h-10 w-auto object-contain sm:h-11"
            style={{ mixBlendMode: "screen" }}
          />
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-mist">
            Building the next generation of AI-native operators, one bootcamp at a time.
          </p>
        </div>

        {/* Contact */}
        <div>
          <div className="mb-5 text-[10px] font-semibold tracking-[0.3em] text-mist">CONTACT</div>
          <ul className="space-y-4">

            <li>
              <a href="mailto:support@neomindstechhub.com"
                className="group flex items-center gap-3 transition-colors hover:text-white">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg glass text-[#EA4335] transition-all duration-200 group-hover:scale-110 group-hover:shadow-[0_0_14px_rgba(234,67,53,0.5)]">
                  <IconGmail />
                </span>
                <span className="text-[13px] text-silver transition-colors group-hover:text-white">
                  support@neomindstechhub.com
                </span>
              </a>
            </li>

            <li>
              <a href="tel:+919515654804"
                className="group flex items-center gap-3 transition-colors hover:text-white">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg glass text-[#25D366] transition-all duration-200 group-hover:scale-110 group-hover:shadow-[0_0_14px_rgba(37,211,102,0.5)]">
                  <IconPhone />
                </span>
                <span className="text-[13px] text-silver transition-colors group-hover:text-white">
                  +91 9515654804
                </span>
              </a>
            </li>

            <li>
              <a href="https://neomindstechhub.com" target="_blank" rel="noopener noreferrer"
                className="group flex items-center gap-3 transition-colors hover:text-white">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg glass text-[#D97757] transition-all duration-200 group-hover:scale-110 group-hover:shadow-[0_0_14px_rgba(217,119,87,0.5)]">
                  <IconGlobe />
                </span>
                <span className="text-[13px] text-silver transition-colors group-hover:text-white">
                  neomindstechhub.com
                </span>
              </a>
            </li>

            <li>
              <a
                href="https://maps.google.com/?q=Moguls+Court+Building+Basheerbagh+Hyderabad"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 transition-colors hover:text-white"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg glass text-[#4285F4] transition-all duration-200 group-hover:scale-110 group-hover:shadow-[0_0_14px_rgba(66,133,244,0.5)]">
                  <IconMapPin />
                </span>
                <span className="text-[12px] text-silver leading-relaxed transition-colors group-hover:text-white">
                  Moguls Court Building, Basheerbagh<br />
                  Office No. 704, 7th Floor, 5-9-59 &amp; 60<br />
                  Beside HP Petrol Pump<br />
                  Hyderabad, Telangana 500001
                </span>
              </a>
            </li>

          </ul>
        </div>

        {/* Social */}
        <div>
          <div className="mb-5 text-[10px] font-semibold tracking-[0.3em] text-mist">CONNECT</div>
          <ul className="space-y-3">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3"
                  onMouseEnter={(e) => {
                    const bubble = e.currentTarget.querySelector<HTMLElement>(".social-bubble");
                    if (bubble) {
                      bubble.style.boxShadow = `0 0 18px ${s.hoverColor}66`;
                      bubble.style.transform = "scale(1.12)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    const bubble = e.currentTarget.querySelector<HTMLElement>(".social-bubble");
                    if (bubble) {
                      bubble.style.boxShadow = "";
                      bubble.style.transform = "";
                    }
                  }}
                >
                  {/* Brand logo bubble */}
                  <span className="social-bubble flex h-9 w-9 shrink-0 items-center justify-center rounded-xl glass transition-all duration-300">
                    {s.icon}
                  </span>
                  {/* Text */}
                  <div>
                    <div className="text-[12px] font-medium text-silver transition-colors duration-200 group-hover:text-white">
                      {s.name}
                    </div>
                    <div className="text-[11px] text-mist/60">{s.handle}</div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Copyright strip */}
      <div className="relative z-10 mx-auto mt-10 flex max-w-6xl flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 sm:flex-row sm:items-center">
        <span className="text-[11px] text-mist">© 2026 {BRAND.org}. All rights reserved.</span>
        <span className="text-[11px] text-gradient-silver">{BRAND.title} · {BRAND.dates}</span>
      </div>

    </footer>
  );
}
