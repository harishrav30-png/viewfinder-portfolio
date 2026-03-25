import { motion } from "motion/react";
import SectionWrapper from "./SectionWrapper";

const cards = [
  {
    title: "Rotman School of Management",
    location: "Toronto, Canada",
    role: "MBA Candidate, 2027",
    status: "ACTIVE",
    description:
      "Currently pursuing an MBA with a focus on healthcare strategy, venture capital, and the business of scaling health-tech solutions. Bridging clinical experience with business acumen to drive innovation from idea to impact.",
    highlights: ["Healthcare Strategy", "Venture Capital", "Health-Tech Innovation"],
  },
  {
    title: "ShiftGuard",
    location: "",
    role: "Co-Founder",
    status: "BUILDING",
    description:
      "Building the future of healthcare workforce management. ShiftGuard uses intelligent scheduling and predictive analytics to reduce burnout, optimize staffing, and improve patient outcomes.",
    highlights: ["Workforce Tech", "Predictive Analytics", "Scheduling AI"],
  },
];

function StatusBadge({ status }) {
  const colors = {
    ACTIVE: "bg-hud-green/20 text-hud-green border-hud-green/30",
    BUILDING: "bg-hud-amber/20 text-hud-amber border-hud-amber/30",
  };
  const dots = {
    ACTIVE: "bg-hud-green",
    BUILDING: "bg-hud-amber",
  };
  return (
    <span
      className={`text-[10px] tracking-widest uppercase px-2 py-0.5 border rounded flex items-center gap-1.5 ${colors[status]}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status]} ${status === "ACTIVE" ? "animate-blink" : ""}`} />
      {status}
    </span>
  );
}

export default function LiveFeedSection() {
  return (
    <SectionWrapper id="livefeed">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="text-hud-dim text-xs tracking-[0.3em] uppercase">
            [&#9654; PLAY] Now Recording
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-white mt-2 tracking-tight">
            Active Subject
          </h2>
          <p className="text-hud-dim text-sm mt-2 max-w-lg">
            What's in focus right now — the work shaping the next chapter.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              className="group relative border border-white/10 rounded-lg p-6 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-white font-medium">{card.title}</h3>
                  {card.location && (
                    <p className="text-hud-dim text-[10px] mt-0.5">{card.location}</p>
                  )}
                  <p className="text-hud-amber text-xs mt-0.5">{card.role}</p>
                </div>
                <StatusBadge status={card.status} />
              </div>

              <p className="text-hud-dim text-sm leading-relaxed mb-5">
                {card.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {card.highlights.map((h) => (
                  <span
                    key={h}
                    className="text-[10px] tracking-wider uppercase px-2 py-1 border border-white/10 text-hud-dim rounded"
                  >
                    {h}
                  </span>
                ))}
              </div>

              {/* Corner brackets decoration */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/10 group-hover:border-hud-cyan/30 transition-colors" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-white/10 group-hover:border-hud-cyan/30 transition-colors" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-white/10 group-hover:border-hud-cyan/30 transition-colors" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-white/10 group-hover:border-hud-cyan/30 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
