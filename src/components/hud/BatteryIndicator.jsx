import { motion, useTransform } from "motion/react";
import { useScrollContext } from "../../context/ScrollContext";

export default function BatteryIndicator() {
  const { scrollYProgress } = useScrollContext();

  const percentage = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const fillWidth = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);
  const fillColor = useTransform(
    scrollYProgress,
    [0, 0.5, 0.8, 1],
    ["#00ff41", "#00ff41", "#ffaa00", "#ff3333"]
  );

  return (
    <div className="flex items-center gap-2">
      <motion.span
        className="text-[10px] md:text-xs tabular-nums"
        style={{ color: fillColor }}
      >
        {/* Render percentage as rounded integer */}
        <motion.span>
          {(() => {
            // We need a component that subscribes to the motion value
            return <PercentText percentage={percentage} />;
          })()}
        </motion.span>
      </motion.span>

      {/* Battery icon */}
      <div className="flex items-center">
        <div className="relative w-6 md:w-7 h-3 border border-white/40 rounded-sm overflow-hidden">
          <motion.div
            className="absolute inset-0 origin-left"
            style={{ width: fillWidth, backgroundColor: fillColor }}
          />
        </div>
        <div className="w-0.5 h-1.5 bg-white/40 rounded-r-sm" />
      </div>
    </div>
  );
}

function PercentText({ percentage }) {
  const rounded = useTransform(percentage, (v) => `${Math.round(v)}%`);
  return <motion.span>{rounded}</motion.span>;
}
