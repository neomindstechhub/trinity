import { BRAND, PLACEHOLDERS } from "@/lib/trinity";

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/5 px-6 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-md glass luminous-border font-display text-sm text-white">N</span>
            <span className="font-display text-lg text-silver">{BRAND.org}</span>
          </div>
          <p className="mt-4 max-w-xs text-[13px] text-mist">
            Building the next generation of AI-native operators, one bootcamp at a time.
          </p>
        </div>
        <div>
          <div className="text-[11px] tracking-[0.25em] text-mist">CONTACT</div>
          <ul className="mt-4 space-y-2 text-[13px] text-silver">
            <li>{PLACEHOLDERS.email}</li>
            <li>{PLACEHOLDERS.phone}</li>
          </ul>
        </div>
        <div>
          <div className="text-[11px] tracking-[0.25em] text-mist">SOCIAL</div>
          <ul className="mt-4 space-y-2 text-[13px] text-silver">
            <li>{PLACEHOLDERS.socials}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl items-center justify-between border-t border-white/5 pt-6 text-[11px] text-mist">
        <span>© 2026 {BRAND.org}. All rights reserved.</span>
        <span>{BRAND.title} · {BRAND.dates}</span>
      </div>
    </footer>
  );
}
