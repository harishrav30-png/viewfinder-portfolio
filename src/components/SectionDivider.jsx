import { motion } from "motion/react";

export default function SectionDivider({ label }) {
  return (
    <div className="relative py-12 flex items-center justify-center overflow-hidden">
      {/* Horizontal line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      />

      {/* Label chip */}
      {label && (
        <motion.span
          className="relative z-10 px-4 py-1.5 bg-surface text-hud-dim text-[9px] tracking-[0.4em] uppercase border border-white/10 rounded"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {label}
        </motion.span>
      )}
    </div>
  );
}
