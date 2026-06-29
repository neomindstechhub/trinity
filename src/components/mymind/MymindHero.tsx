import { motion } from "framer-motion";

const HERO_VIDEO =
  "https://carbon-media.accelerator.net/00000000001/iOt8YOTZL5jdyQMI5It4iw;2160x2160/frame(1).mp4";

interface HighlightedWord {
  word: string;
  color: string;
}

const HIGHLIGHTED_WORDS: HighlightedWord[] = [
  { word: "notes", color: "#FF5924" },
  { word: "bookmarks", color: "#FF7DD3" },
  { word: "inspiration", color: "#85D3FF" },
  { word: "articles", color: "#FF6866" },
  { word: "images", color: "#FFE926" },
];

function HighlightedSubheadline() {
  const text =
    "All your notes, bookmarks, inspiration, articles and images in one single, private place.";

  const wordMap = new Map(HIGHLIGHTED_WORDS.map((hw) => [hw.word, hw.color]));

  const parts = text.split(/(\b\w+\b)/g);

  return (
    <p
      className="text-lg leading-relaxed sm:text-xl md:text-2xl"
      style={{ color: "#748297" }}
    >
      {parts.map((part, i) => {
        const color = wordMap.get(part.toLowerCase());
        if (color) {
          return (
            <span
              key={i}
              className="mx-0.5 inline-block rounded-md px-2 py-0.5 font-medium"
              style={{
                background: color + "25",
                color: "#24272D",
              }}
            >
              {part}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </p>
  );
}

export function MymindHero() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-16">
      {/* Background video */}
      <video
        src={HERO_VIDEO}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      />
      {/* White overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(255,255,255,0.88)" }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6 text-xs font-semibold uppercase tracking-[0.2em]"
          style={{ color: "#FF5924" }}
        >
          Your second mind
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 font-bold leading-tight tracking-tight"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
            color: "#24272D",
          }}
        >
          Remember everything.
          <br />
          Organize nothing.
        </motion.h1>

        {/* Subheadline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mx-auto mb-10 max-w-2xl"
        >
          <HighlightedSubheadline />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap"
        >
          {/* iPhone App */}
          <a
            href="https://apps.apple.com/us/app/mymind/id1532801341"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:scale-105 hover:shadow-xl"
            style={{ background: "#24272D", minWidth: 180 }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5 shrink-0"
              aria-hidden="true"
            >
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11" />
            </svg>
            <div className="text-left">
              <div className="text-[10px] opacity-70">Download on the</div>
              <div className="text-sm font-semibold">iPhone App</div>
            </div>
          </a>

          {/* Browser Extension */}
          <a
            href="https://chrome.google.com/webstore/detail/mymind/kknibbkdpiicfdcomcoadbipidijkbme"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-full border px-5 py-3 text-sm font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{ borderColor: "#24272D", color: "#24272D", minWidth: 180 }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-5 w-5 shrink-0"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 0 1-.657.643 48.39 48.39 0 0 1-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 0 1-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 0 0-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 0 1-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 0 0 .657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 0 1-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.401.604-.401.959v0c0 .333.277.599.61.58a48.1 48.1 0 0 0 5.427-.63 48.05 48.05 0 0 0 .582-4.717.532.532 0 0 0-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.959.401v0a.656.656 0 0 0 .658-.663 48.422 48.422 0 0 0-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 0 1-.61-.58v0Z"
              />
            </svg>
            <div className="text-left">
              <div className="text-[10px] opacity-60">Add the</div>
              <div className="text-sm font-semibold">Browser Extension</div>
            </div>
          </a>

          {/* Android App */}
          <a
            href="https://play.google.com/store/apps/details?id=com.mymind.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-full border px-5 py-3 text-sm font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{ borderColor: "#24272D", color: "#24272D", minWidth: 180 }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5 shrink-0"
              aria-hidden="true"
            >
              <path d="M17.523 0c-.43 0-.862.165-1.192.497L14.81 2.016A9.93 9.93 0 0 0 12 1.5c-.98 0-1.926.142-2.81.516L7.67.497A1.685 1.685 0 0 0 5.286 2.88l1.085 1.085A9.95 9.95 0 0 0 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10a9.95 9.95 0 0 0-4.37-8.035L18.715 2.88A1.685 1.685 0 0 0 17.523 0zM8.5 15a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm7 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
            </svg>
            <div className="text-left">
              <div className="text-[10px] opacity-60">Get it on</div>
              <div className="text-sm font-semibold">Android App</div>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
