import { useTimecode } from "../../hooks/useTimecode";

export default function RecIndicator() {
  const timecodeRef = useTimecode();

  return (
    <div className="flex items-center gap-2">
      <span className="w-2 h-2 rounded-full bg-hud-red animate-blink shadow-[0_0_6px_rgba(255,51,51,0.6)]" />
      <span className="text-hud-red text-[10px] md:text-xs tracking-widest font-medium">
        REC
      </span>
      <span
        ref={timecodeRef}
        className="text-white/70 text-[10px] md:text-xs tabular-nums"
      >
        00:00:00:00
      </span>
    </div>
  );
}
