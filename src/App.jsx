import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ScrollProvider } from "./context/ScrollContext";
import HUD from "./components/hud/HUD";
import FocusPullOverlay from "./components/FocusPullOverlay";
import InitSplash from "./components/InitSplash";
import SectionDivider from "./components/SectionDivider";
import ArchiveSection from "./components/sections/ArchiveSection";
import LiveFeedSection from "./components/sections/LiveFeedSection";
import BRollSection from "./components/sections/BRollSection";
import QueuedSection from "./components/sections/QueuedSection";
import ExportSection from "./components/sections/ExportSection";

export default function App() {
  const [initialized, setInitialized] = useState(false);

  const handleInitComplete = useCallback(() => {
    setInitialized(true);
  }, []);

  return (
    <>
      <AnimatePresence>
        {!initialized && <InitSplash onComplete={handleInitComplete} />}
      </AnimatePresence>

      <ScrollProvider>
        <div className="scanlines noise">
          <HUD />
          <FocusPullOverlay />

          {/* Hero / Title card */}
          <section className="min-h-screen flex flex-col items-center justify-center px-6 relative">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={initialized ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-hud-dim text-[10px] md:text-xs tracking-[0.4em] uppercase mb-4">
                Portfolio
              </p>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
                Harish Ravisangar
              </h1>

              {/* Headshot */}
              <motion.div
                className="mt-6 mb-6 flex justify-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={initialized ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-white/15 shadow-[0_0_20px_rgba(0,229,255,0.1)]">
                  <img
                    src="/images/headshot.jpg"
                    alt="Harish Ravisangar"
                    className="w-full h-full object-cover object-[55%_35%]"
                  />
                </div>
              </motion.div>

              <p className="text-hud-dim text-xs md:text-sm mt-4 max-w-md mx-auto leading-relaxed">
                Clinician. Builder. Storyteller.
                <br />
                A career captured frame by frame.
              </p>

              {/* Scroll indicator */}
              <motion.div
                className="mt-16 flex flex-col items-center gap-2 text-hud-dim/40"
                initial={{ opacity: 0 }}
                animate={initialized ? { opacity: 1 } : {}}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                <span className="text-[9px] tracking-[0.3em] uppercase">Scroll to play</span>
                <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
              </motion.div>
            </motion.div>
          </section>

          <SectionDivider label="Rewinding" />
          <ArchiveSection />

          <SectionDivider label="Now Playing" />
          <LiveFeedSection />

          <SectionDivider label="Supplemental" />
          <BRollSection />

          <SectionDivider label="Up Next" />
          <QueuedSection />

          <SectionDivider label="Exporting" />
          <ExportSection />
        </div>
      </ScrollProvider>
    </>
  );
}
