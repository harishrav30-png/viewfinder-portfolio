import { motion } from "motion/react";
import { useState } from "react";
import SectionWrapper from "./SectionWrapper";

const travelVideos = [
  { title: "Iceland", videoId: "-BtFojNRrIo" },
  { title: "Las Vegas", videoId: "kPmih_giurA" },
  { title: "New York City", videoId: "AQ-j9xGY4UE" },
  { title: "Peru", videoId: "saBLIb7uK2k" },
  { title: "West Coast Canada", videoId: "4xM9kBbtmCc" },
  { title: "Whistler", videoId: "s1SFmS1Xr6A" },
];

const sports = [
  {
    title: "Basketball",
    color: "from-orange-900/40 to-red-900/40",
    icon: "🏀",
    image: "/images/basketball.jpeg",
  },
  {
    title: "Running",
    color: "from-green-900/40 to-teal-900/40",
    icon: "🏃",
    image: "/images/running.jpg",
  },
  {
    title: "Snowboarding",
    color: "from-blue-900/40 to-cyan-900/40",
    icon: "🏂",
    image: "/images/snowboarding.jpg",
  },
];

function VideoCard({ video, index }) {
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const thumbnailUrl = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;

  return (
    <motion.div
      className="group relative aspect-video rounded-lg overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 bg-surface-light cursor-pointer"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { if (!playing) setHovered(false); }}
      onClick={() => setPlaying(true)}
    >
      {/* YouTube embed — loads on hover, autoplays on click */}
      {(hovered || playing) && (
        <iframe
          src={`https://www.youtube.com/embed/${video.videoId}?rel=0&modestbranding=1${playing ? "&autoplay=1" : ""}`}
          title={video.title}
          className={`absolute inset-0 w-full h-full z-20 transition-opacity duration-500 ${
            hovered || playing ? "opacity-100" : "opacity-0"
          }`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}

      {/* Thumbnail — default state */}
      <div className={`absolute inset-0 transition-opacity duration-500 ${hovered || playing ? "opacity-0" : "opacity-100"}`}>
        <img
          src={thumbnailUrl}
          alt={video.title}
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />

        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full border-2 border-white/40 flex items-center justify-center group-hover:border-hud-cyan/60 group-hover:scale-110 transition-all duration-300">
            <div className="w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-l-[14px] border-l-white/80 ml-1" />
          </div>
        </div>

        {/* Video title */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-hud-red animate-blink" />
            <span className="text-[9px] text-hud-dim tracking-widest">REC</span>
          </div>
          <h4 className="text-white text-sm font-medium">{video.title}</h4>
        </div>

        {/* Film strip perforations */}
        <div className="absolute top-0 left-0 right-0 h-5 flex items-center justify-center gap-2 bg-black/30">
          {Array.from({ length: 10 }).map((_, j) => (
            <div key={j} className="w-1.5 h-1.5 rounded-sm bg-black/50" />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function BRollSection() {
  return (
    <SectionWrapper id="broll">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="text-hud-dim text-xs tracking-[0.3em] uppercase">
            [FF &gt;&gt;] Supplemental Footage
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-white mt-2 tracking-tight">
            B-Roll
          </h2>
          <p className="text-hud-dim text-sm mt-2 max-w-lg">
            The off-script moments — creativity, competition, and the things that fuel the work.
          </p>
        </motion.div>

        {/* Videography */}
        <div className="mb-14">
          <motion.h3
            className="text-hud-cyan text-[10px] tracking-[0.3em] mb-6 flex items-center gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="w-3 h-px bg-hud-cyan" />
            VIDEOGRAPHY — TRAVEL FILMS
          </motion.h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {travelVideos.map((video, i) => (
              <VideoCard key={i} video={video} index={i} />
            ))}
          </div>
        </div>

        {/* Sports */}
        <div>
          <motion.h3
            className="text-hud-cyan text-[10px] tracking-[0.3em] mb-6 flex items-center gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="w-3 h-px bg-hud-cyan" />
            SPORTS
          </motion.h3>

          <div className="grid grid-cols-3 gap-4">
            {sports.map((sport, i) => (
              <motion.div
                key={i}
                className={`group relative aspect-[3/4] rounded-lg overflow-hidden border border-white/10 bg-gradient-to-br ${sport.color} hover:border-white/20 transition-all duration-300`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Sport image or emoji placeholder */}
                {sport.image ? (
                  <>
                    <div className="absolute inset-0 flex items-center justify-center text-5xl md:text-6xl opacity-30 group-hover:opacity-0 transition-opacity duration-500">
                      {sport.icon}
                    </div>
                    <img
                      src={sport.image}
                      alt={sport.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-70 transition-opacity duration-500"
                    />
                  </>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-5xl md:text-6xl opacity-30 group-hover:opacity-50 transition-opacity">
                    {sport.icon}
                  </div>
                )}

                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                  <h4 className="text-white text-sm font-medium">{sport.title}</h4>
                </div>

                {/* Viewfinder corners */}
                <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-white/15 group-hover:border-hud-cyan/30 transition-colors" />
                <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-white/15 group-hover:border-hud-cyan/30 transition-colors" />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-white/15 group-hover:border-hud-cyan/30 transition-colors" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-white/15 group-hover:border-hud-cyan/30 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
