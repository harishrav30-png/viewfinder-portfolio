import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

const bootLines = [
  { text: "VIEWFINDER OS v4.2.1", delay: 0 },
  { text: "Initializing sensor array...", delay: 300 },
  { text: "Calibrating white balance...", delay: 600 },
  { text: "Loading lens profile...", delay: 900 },
  { text: "Mounting storage media...", delay: 1200 },
  { text: "Buffer allocated: 2048 MB", delay: 1500 },
  { text: "Codec: H.265 / ProRes", delay: 1700 },
  { text: "Framerate: 30p locked", delay: 1900 },
  { text: "SYSTEM READY ●", delay: 2200 },
];

export default function InitSplash({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timers = bootLines.map((line, i) =>
      setTimeout(() => setVisibleLines(i + 1), line.delay)
    );

    const fadeTimer = setTimeout(() => setFading(true), 2800);
    const doneTimer = setTimeout(() => onComplete(), 3400);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!fading && (
        <motion.div
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-md w-full px-6">
            {/* Boot logo */}
            <motion.div
              className="text-center mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="inline-flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-hud-red animate-blink" />
                <span className="text-hud-red text-[10px] tracking-[0.3em]">INITIALIZING</span>
              </div>
            </motion.div>

            {/* Boot log */}
            <div className="space-y-1.5 font-mono">
              {bootLines.slice(0, visibleLines).map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  className={`text-[11px] tracking-wide ${
                    i === bootLines.length - 1
                      ? "text-hud-green mt-3"
                      : "text-hud-dim"
                  }`}
                >
                  <span className="text-white/20 mr-2">{String(i).padStart(2, "0")}</span>
                  {line.text}
                </motion.div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="mt-6 w-full h-px bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-hud-cyan"
                initial={{ width: "0%" }}
                animate={{ width: `${(visibleLines / bootLines.length) * 100}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
