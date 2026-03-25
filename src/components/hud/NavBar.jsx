import { useScrollContext } from "../../context/ScrollContext";

const navItems = [
  { id: "archive", icon: "◀◀", label: "Archive", shortLabel: "RW" },
  { id: "livefeed", icon: "▶", label: "Active", shortLabel: "PLAY" },
  { id: "broll", icon: "▶▶", label: "B-Roll", shortLabel: "FF" },
  { id: "queued", icon: "⏭", label: "Queued", shortLabel: "NEXT" },
  { id: "export", icon: "⏏", label: "Export", shortLabel: "EJECT" },
];

export default function NavBar() {
  const { activeSectionId, triggerFocusPull } = useScrollContext();

  return (
    <nav className="flex items-center justify-center gap-1 md:gap-2">
      {navItems.map((item) => {
        const isActive = activeSectionId === item.id;
        return (
          <button
            key={item.id}
            onClick={() => triggerFocusPull(item.id)}
            className={`
              pointer-events-auto relative px-2 md:px-4 py-2 text-[9px] md:text-[11px] tracking-wider uppercase
              transition-all duration-200 rounded border
              ${
                isActive
                  ? "text-hud-cyan border-hud-cyan/40 bg-hud-cyan/10 shadow-[0_0_10px_rgba(0,229,255,0.15)]"
                  : "text-hud-dim border-white/10 hover:text-white/80 hover:border-white/20"
              }
            `}
          >
            <span className="hidden md:inline mr-1.5 opacity-60">{item.icon}</span>
            <span className="md:hidden">{item.shortLabel}</span>
            <span className="hidden md:inline">{item.label}</span>
            {isActive && (
              <span className="absolute -bottom-px left-1/2 -translate-x-1/2 w-4 h-px bg-hud-cyan" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
