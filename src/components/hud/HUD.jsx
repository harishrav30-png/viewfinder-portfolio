import RecIndicator from "./RecIndicator";
import BatteryIndicator from "./BatteryIndicator";
import NavBar from "./NavBar";
import MetadataCorners from "./MetadataCorners";

export default function HUD() {
  return (
    <div className="fixed inset-0 z-50 pointer-events-none font-mono">
      {/* Glassmorphism background — very subtle */}
      <div className="absolute inset-0 bg-black/5" />

      {/* Viewfinder border */}
      <div className="absolute inset-3 md:inset-4 border border-white/[0.08] rounded-sm">
        {/* Corner crosshairs */}
        {/* Top-left */}
        <div className="absolute -top-px -left-px w-6 h-6 border-t-2 border-l-2 border-white/20 rounded-tl-sm" />
        {/* Top-right */}
        <div className="absolute -top-px -right-px w-6 h-6 border-t-2 border-r-2 border-white/20 rounded-tr-sm" />
        {/* Bottom-left */}
        <div className="absolute -bottom-px -left-px w-6 h-6 border-b-2 border-l-2 border-white/20 rounded-bl-sm" />
        {/* Bottom-right */}
        <div className="absolute -bottom-px -right-px w-6 h-6 border-b-2 border-r-2 border-white/20 rounded-br-sm" />

        {/* Center crosshair */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.07]">
          <div className="w-px h-8 bg-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div className="h-px w-8 bg-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Top bar */}
      <div className="absolute top-4 md:top-5 left-5 md:left-6 right-5 md:right-6 flex items-center justify-between">
        <RecIndicator />
        <BatteryIndicator />
      </div>

      {/* Bottom nav */}
      <div className="absolute bottom-4 md:bottom-5 left-0 right-0 flex justify-center">
        <NavBar />
      </div>

      {/* Metadata corners */}
      <MetadataCorners />
    </div>
  );
}
