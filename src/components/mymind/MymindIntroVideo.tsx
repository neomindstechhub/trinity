import { useRef, useState } from "react";
import { motion } from "framer-motion";

const DESKTOP_VIDEO =
  "https://carbon-media.accelerator.net/00000000001/ji9KfXI5e4Bby7egHtQulR;2200x1560/frame(1).mp4";
const IPHONE_VIDEO =
  "https://carbon-media.accelerator.net/00000000001/ePBtdSh5uc6bzPsGyzxVy3;456x972/frame(1).mp4";
const IPHONE_MOCKUP =
  "https://mymind.com/wp-content/uploads/2023/06/iphone-video-mockup.webp";

export function MymindIntroVideo() {
  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    if (desktopVideoRef.current) {
      desktopVideoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section className="w-full bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          {/* Desktop video container */}
          <div
            className="relative overflow-hidden rounded-2xl shadow-2xl"
            style={{ aspectRatio: "2200 / 1560" }}
          >
            <video
              ref={desktopVideoRef}
              src={DESKTOP_VIDEO}
              muted
              playsInline
              loop
              className="h-full w-full object-cover"
              style={{ display: "block" }}
            />

            {/* Play button overlay */}
            {!isPlaying && (
              <motion.button
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handlePlay}
                aria-label="Play video"
                className="absolute inset-0 flex items-center justify-center"
              >
                <div
                  className="flex h-20 w-20 items-center justify-center rounded-full shadow-2xl transition-transform duration-200 hover:scale-110"
                  style={{
                    background: "linear-gradient(180deg, #FF5924 0%, #FFA86A 100%)",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="white"
                    className="ml-1 h-8 w-8"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </motion.button>
            )}

            {/* iPhone mockup floating on bottom-left */}
            <div
              className="absolute bottom-0 left-8 w-[14%] translate-y-4"
              style={{ zIndex: 10 }}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src={IPHONE_MOCKUP}
                  alt="mymind iPhone app"
                  className="relative z-10 h-auto w-full object-contain"
                />
                {/* iPhone inner video */}
                <video
                  src={IPHONE_VIDEO}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ zIndex: 5 }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
