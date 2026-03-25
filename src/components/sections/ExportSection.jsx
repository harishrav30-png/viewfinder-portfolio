import { motion } from "motion/react";
import SectionWrapper from "./SectionWrapper";

const contactLinks = [
  { label: "Email", value: "harish.ravisangar@rotman.utoronto.ca", href: "mailto:harish.ravisangar@rotman.utoronto.ca" },
  { label: "LinkedIn", value: "linkedin.com/in/harish-ravisangar", href: "https://www.linkedin.com/in/harish-ravisangar/" },
];

export default function ExportSection() {
  return (
    <SectionWrapper id="export">
      <div className="max-w-2xl mx-auto">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="text-hud-dim text-xs tracking-[0.3em] uppercase">
            [⏏ EJECT] Exporting Media
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-white mt-2 tracking-tight">
            Resume.pdf
          </h2>
          <p className="text-hud-dim text-sm mt-2 max-w-lg mx-auto">
            Ready to export — download the reel or get in touch.
          </p>
        </motion.div>

        {/* File export dialog */}
        <motion.div
          className="border border-white/10 rounded-lg overflow-hidden mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          {/* Title bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-hud-red" />
              <div className="w-2 h-2 rounded-full bg-hud-amber" />
              <div className="w-2 h-2 rounded-full bg-hud-green" />
            </div>
            <span className="text-hud-dim text-xs">EXPORT_RESUME.pdf</span>
            <span className="text-hud-dim text-xs">2.4 MB</span>
          </div>

          {/* File info */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-left">
                <p className="text-white text-sm font-medium">Resume_2026.pdf</p>
                <p className="text-hud-dim text-xs mt-0.5">Last modified: March 2026</p>
              </div>
              <span className="text-hud-green text-xs border border-hud-green/30 bg-hud-green/10 px-2 py-0.5 rounded">
                READY
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-4">
              <motion.div
                className="h-full bg-hud-cyan rounded-full"
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
                viewport={{ once: true }}
              />
            </div>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2 border border-hud-cyan/30 text-hud-cyan text-xs tracking-wider uppercase rounded hover:bg-hud-cyan/10 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 18h16" />
              </svg>
              Download Resume
            </a>
          </div>
        </motion.div>

        {/* Contact links */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          {contactLinks.map((link, i) => (
            <motion.a
              key={i}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-3 border border-white/10 rounded-lg hover:border-white/20 hover:bg-white/[0.02] transition-all group"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              viewport={{ once: true }}
            >
              <span className="text-hud-dim text-xs tracking-widest uppercase">
                {link.label}
              </span>
              <span className="text-white/60 text-sm group-hover:text-hud-cyan transition-colors">
                {link.value}
              </span>
            </motion.a>
          ))}
        </motion.div>

        {/* Footer */}
        <p className="text-hud-dim text-[10px] tracking-widest mt-16 opacity-40">
          END OF REEL — © {new Date().getFullYear()}
        </p>
      </div>
    </SectionWrapper>
  );
}
