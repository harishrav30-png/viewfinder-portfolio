import { useEffect, useState, useRef } from "react";

export function useSectionObserver(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0]);
  const refs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let best = null;
        let bestRatio = 0;
        entries.forEach((entry) => {
          if (entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            best = entry.target.id;
          }
        });
        if (best) setActiveId(best);
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        refs.current[id] = el;
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
