import { useRef, useEffect, useCallback } from "react";

export function useTimecode() {
  const ref = useRef(null);
  const startTime = useRef(null);
  const rafId = useRef(null);

  const update = useCallback(() => {
    if (!startTime.current) startTime.current = performance.now();
    const elapsed = performance.now() - startTime.current;

    const totalSeconds = Math.floor(elapsed / 1000);
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    const frames = String(Math.floor((elapsed % 1000) / (1000 / 30))).padStart(2, "0");

    if (ref.current) {
      ref.current.textContent = `${hours}:${minutes}:${seconds}:${frames}`;
    }

    rafId.current = requestAnimationFrame(update);
  }, []);

  useEffect(() => {
    rafId.current = requestAnimationFrame(update);
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [update]);

  return ref;
}
