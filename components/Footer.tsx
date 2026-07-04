import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-white font-semibold">
              Soft<span className="gradient-text">Saver</span>
            </span>
          </div>

          {/* Center */}
          <div className="text-center">
            <p className="text-slate-500 text-sm">
              IEEE Communications Society — &quot;Communication Technology Changing the World&quot;
            </p>
            <p className="text-slate-600 text-xs mt-1">
              Documentation & Concept Website · System not yet deployed · © 2025 SoftSaver Project Team
            </p>
          </div>

          {/* IEEE badge */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-sky-500/20 bg-sky-500/5">
            <span className="text-sky-400 text-xs font-bold">IEEE</span>
            <span className="text-slate-500 text-xs">ComSoc Competition</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
