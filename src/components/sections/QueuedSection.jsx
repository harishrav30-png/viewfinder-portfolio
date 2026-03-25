import { motion } from "motion/react";
import SectionWrapper from "./SectionWrapper";

const queuedItems = [
  {
    title: "Co-op Analyst",
    org: "CAN Health Network, Oakville, Canada",
    timing: "Summer 2026",
    tags: ["Startups", "Market Access", "Consulting"],
    icon: "◎",
  },
  {
    title: "MBA Exchange",
    org: "ESADE, Barcelona, Spain",
    timing: "Fall 2026",
    tags: ["Exchange", "Entrepreneurship", "Venture Capital"],
    icon: "◎",
  },
  {
    title: "Travel Films — Upcoming Uploads",
    org: "Japan/Philippines, France, Costa Rica, Scandinavia",
    timing: "Coming Soon",
    tags: ["Videography", "Travel", "Storytelling"],
    icon: "▶",
  },
];

export default function QueuedSection() {
  return (
    <SectionWrapper id="queued">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="text-hud-dim text-xs tracking-[0.3em] uppercase">
            [▶▶] Preview
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-white mt-2 tracking-tight">
            Queued Footage
          </h2>
          <p className="text-hud-dim text-sm mt-2 max-w-lg">
            What's next on the timeline — upcoming chapters already in pre-production.
          </p>
        </motion.div>

        <div className="space-y-4">
          {queuedItems.map((item, i) => (
            <motion.div
              key={i}
              className="group relative border border-dashed border-white/10 rounded-lg p-6 hover:border-white/20 hover:bg-white/[0.02] transition-all duration-300"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-start gap-4">
                {/* Queue indicator */}
                <div className="flex-shrink-0 w-10 h-10 rounded border border-white/10 flex items-center justify-center text-hud-cyan/60 text-sm">
                  {item.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-white font-medium text-sm md:text-base">
                        {item.title}
                      </h3>
                      <p className="text-hud-amber text-xs mt-0.5">{item.org}</p>
                    </div>
                    <span className="flex-shrink-0 text-[10px] tracking-widest uppercase px-2 py-0.5 border border-hud-cyan/20 bg-hud-cyan/5 text-hud-cyan/70 rounded">
                      {item.timing}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] tracking-wider uppercase px-2 py-1 border border-white/10 text-hud-dim rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dashed progress line */}
              <div className="absolute bottom-0 left-6 right-6 h-px border-b border-dashed border-white/5" />
            </motion.div>
          ))}
        </div>

        {/* Playhead indicator */}
        <motion.div
          className="mt-8 flex items-center gap-3 text-hud-dim/40"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="flex-1 h-px bg-white/5" />
          <span className="text-[9px] tracking-[0.3em] uppercase">Pending post-production</span>
          <div className="flex-1 h-px bg-white/5" />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
