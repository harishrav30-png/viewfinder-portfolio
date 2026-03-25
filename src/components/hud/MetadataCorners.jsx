import { AnimatePresence, motion } from "motion/react";
import { useScrollContext } from "../../context/ScrollContext";
import { sectionMeta } from "../../data/sectionMeta";

export default function MetadataCorners() {
  const { activeSectionId } = useScrollContext();
  const meta = sectionMeta[activeSectionId] || sectionMeta.archive;

  return (
    <>
      {/* Bottom-left metadata */}
      <div className="hidden md:block absolute bottom-14 left-4 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSectionId + "-left"}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.25 }}
            className="text-[10px] text-hud-dim space-y-1"
          >
            <div className="flex items-center gap-3">
              <span>
                ISO <span className="text-white/60">{meta.iso}</span>
              </span>
              <span>
                SS <span className="text-white/60">{meta.shutter}</span>
              </span>
              <span>
                <span className="text-white/60">{meta.aperture}</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span>
                WB <span className="text-white/60">{meta.wb}</span>
              </span>
              <span>
                MODE <span className="text-white/60">{meta.mode}</span>
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom-right metadata */}
      <div className="hidden md:block absolute bottom-14 right-4 pointer-events-none text-right">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSectionId + "-right"}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.25 }}
            className="text-[10px] text-hud-dim space-y-1"
          >
            <div className="flex items-center justify-end gap-3">
              <span>
                <span className="text-white/60">{meta.codec}</span>
              </span>
              <span>
                <span className="text-white/60">{meta.fps}</span>
              </span>
            </div>
            <div>
              <span className="text-hud-cyan/60 tracking-widest">
                [{meta.label}]
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
