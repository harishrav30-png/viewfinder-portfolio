import { motion, AnimatePresence } from "motion/react";
import { useScrollContext } from "../context/ScrollContext";

export default function FocusPullOverlay() {
  const { isFocusPulling } = useScrollContext();

  return (
    <AnimatePresence>
      {isFocusPulling && (
        <motion.div
          className="fixed inset-0 z-40 pointer-events-none"
          style={{ willChange: "filter" }}
          initial={{ filter: "blur(0px)", opacity: 1 }}
          animate={{
            filter: ["blur(0px)", "blur(12px)", "blur(12px)", "blur(0px)"],
            opacity: [1, 1, 1, 1],
          }}
          exit={{ filter: "blur(0px)" }}
          transition={{
            duration: 0.6,
            times: [0, 0.3, 0.5, 1],
            ease: "easeInOut",
          }}
        >
          <div className="w-full h-full bg-black/20 backdrop-blur-[1px]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
