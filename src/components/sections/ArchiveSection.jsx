import { motion } from "motion/react";
import SectionWrapper from "./SectionWrapper";

const education = [
  {
    year: "2018",
    title: "Honours Bachelor of Science",
    org: "McMaster University, Hamilton, Canada",
  },
  {
    year: "2023",
    title: "Advanced Diploma — Respiratory Therapy",
    org: "Michener Institute of Education at UHN, Toronto, Canada",
  },
];

const professional = [
  {
    year: "2019 — 2023",
    title: "Clinical Research Project Assistant / Coordinator",
    org: "SickKids, Toronto, Canada",
    tags: ["Pediatric Clinical Research", "Clinical Trial Management", "Regulatory Compliance"],
  },
  {
    year: "2023 — 2025",
    title: "Registered Respiratory Therapist",
    org: "Sinai Health, Toronto, Canada",
    tags: ["Acute Care Medicine", "Critical Care & Ventilation", "Quality Improvement"],
  },
];

const volunteer = [
  {
    year: "2017 — 2018",
    title: "President",
    org: "McMaster Right to Play, Hamilton, Canada",
  },
  {
    year: "2022 — 2023",
    title: "President of Board of Directors",
    org: "TSCC 2341, Toronto, Canada",
  },
  {
    year: "2025 — Present",
    title: "Internal Director",
    org: "Healthcare Management Association, Toronto, Canada",
  },
];

function EntryCard({ item, index, accentColor, dotColor }) {
  return (
    <motion.div
      className="group relative border border-white/10 rounded-lg p-5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
    >
      {/* Accent top border */}
      <div
        className="absolute top-0 left-4 right-4 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${accentColor}40, transparent)` }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <span className="text-xs tracking-widest font-medium" style={{ color: accentColor }}>
            {item.year}
          </span>
          <h4 className="text-white font-medium mt-1 text-sm md:text-base">{item.title}</h4>
          <p className="text-hud-amber text-xs mt-0.5">{item.org}</p>
        </div>
        <div
          className="flex-shrink-0 w-2 h-2 rounded-full mt-2 shadow-[0_0_8px]"
          style={{ backgroundColor: dotColor, boxShadow: `0 0 8px ${dotColor}60` }}
        />
      </div>

      {item.tags && (
        <div className="flex flex-wrap gap-2 mt-4">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] tracking-wider uppercase px-2 py-1 rounded"
              style={{
                border: `1px solid ${accentColor}25`,
                color: `${accentColor}aa`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Corner brackets */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/10 group-hover:border-white/20 transition-colors" style={{ borderColor: `${accentColor}15` }} />
      <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-white/10 group-hover:border-white/20 transition-colors" style={{ borderColor: `${accentColor}15` }} />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-white/10 group-hover:border-white/20 transition-colors" style={{ borderColor: `${accentColor}15` }} />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-white/10 group-hover:border-white/20 transition-colors" style={{ borderColor: `${accentColor}15` }} />
    </motion.div>
  );
}

function SubsectionBlock({ title, icon, accentColor, children }) {
  return (
    <motion.div
      className="mb-16 last:mb-0"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Subsection header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-8 h-8 rounded border flex items-center justify-center text-sm"
          style={{
            borderColor: `${accentColor}30`,
            backgroundColor: `${accentColor}10`,
            color: accentColor,
          }}
        >
          {icon}
        </div>
        <div className="flex items-center gap-3 flex-1">
          <h3
            className="text-xs tracking-[0.25em] uppercase font-medium"
            style={{ color: accentColor }}
          >
            {title}
          </h3>
          <div
            className="flex-1 h-px"
            style={{ background: `linear-gradient(90deg, ${accentColor}30, transparent)` }}
          />
        </div>
      </div>

      {/* Cards */}
      <div className="space-y-4 ml-0 md:ml-11">
        {children}
      </div>
    </motion.div>
  );
}

export default function ArchiveSection() {
  return (
    <SectionWrapper id="archive">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="text-hud-dim text-xs tracking-[0.3em] uppercase">
            [&lt;&lt; RW] Rewinding
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-white mt-2 tracking-tight">
            Archive
          </h2>
          <p className="text-hud-dim text-sm mt-2 max-w-lg">
            The foundational footage from education to experience to community leadership.
          </p>
        </motion.div>

        <SubsectionBlock title="Education" icon="🎓" accentColor="#00e5ff">
          {education.map((item, i) => (
            <EntryCard key={i} item={item} index={i} accentColor="#00e5ff" dotColor="#00e5ff" />
          ))}
        </SubsectionBlock>

        <SubsectionBlock title="Professional Experience" icon="⚕" accentColor="#00ff41">
          {professional.map((item, i) => (
            <EntryCard key={i} item={item} index={i} accentColor="#00ff41" dotColor="#00ff41" />
          ))}
        </SubsectionBlock>

        <SubsectionBlock title="Volunteer Experience" icon="♡" accentColor="#c084fc">
          {volunteer.map((item, i) => (
            <EntryCard key={i} item={item} index={i} accentColor="#c084fc" dotColor="#c084fc" />
          ))}
        </SubsectionBlock>
      </div>
    </SectionWrapper>
  );
}
