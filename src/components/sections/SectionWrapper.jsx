import { motion } from "motion/react";

export default function SectionWrapper({ id, children, className = "" }) {
  return (
    <motion.section
      id={id}
      className={`min-h-screen relative px-6 md:px-16 lg:px-24 py-24 ${className}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.section>
  );
}
