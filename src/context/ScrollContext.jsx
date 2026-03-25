import { createContext, useContext, useState, useCallback, useMemo } from "react";
import { useScroll } from "motion/react";
import { useSectionObserver } from "../hooks/useSectionObserver";
import { sectionOrder } from "../data/sectionMeta";

const ScrollContext = createContext(null);

export function ScrollProvider({ children }) {
  const { scrollYProgress } = useScroll();
  const activeSectionId = useSectionObserver(sectionOrder);
  const [isFocusPulling, setIsFocusPulling] = useState(false);

  const triggerFocusPull = useCallback((targetId) => {
    if (isFocusPulling) return;
    setIsFocusPulling(true);

    // After blur ramps up (200ms), scroll instantly, then let blur clear
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "instant" });
      }
      // Let blur clear over 400ms
      setTimeout(() => {
        setIsFocusPulling(false);
      }, 400);
    }, 200);
  }, [isFocusPulling]);

  const value = useMemo(
    () => ({ scrollYProgress, activeSectionId, isFocusPulling, triggerFocusPull }),
    [scrollYProgress, activeSectionId, isFocusPulling, triggerFocusPull]
  );

  return (
    <ScrollContext.Provider value={value}>
      {children}
    </ScrollContext.Provider>
  );
}

export function useScrollContext() {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("useScrollContext must be used within ScrollProvider");
  return ctx;
}
