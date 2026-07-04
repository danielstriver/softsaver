"use client";
import { Monitor, FileText, FlaskConical, ExternalLink, Clock } from "lucide-react";

const placeholders = [
  {
    icon: Monitor,
    title: "Live System Dashboard",
    desc: "Real-time sensor data feeds, risk heat maps, and active alert status will be accessible here once the system enters Phase 3 testing.",
    label: "Dashboard Link",
    color: "sky",
  },
  {
    icon: FlaskConical,
    title: "Prototype Demo",
    desc: "A working demonstration of the IoT sensor pipeline and AI prediction engine — available following Phase 2 hardware deployment.",
    label: "Demo Video",
    color: "indigo",
  },
  {
    icon: FileText,
    title: "Research Paper",
    desc: "A peer-reviewed technical paper documenting the architecture, methodology, experiments, and findings will be published post-evaluation.",
    label: "Read Paper",
    color: "violet",
  },
];

const colorMap: Record<string, { icon: string; bg: string; border: string; btn: string }> = {
  sky: { icon: "text-sky-400", bg: "bg-sky-500/8", border: "border-sky-500/20", btn: "border-sky-500/30 text-sky-400 hover:bg-sky-500/10" },
  indigo: { icon: "text-indigo-400", bg: "bg-indigo-500/8", border: "border-indigo-500/20", btn: "border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10" },
  violet: { icon: "text-violet-400", bg: "bg-violet-500/8", border: "border-violet-500/20", btn: "border-violet-500/30 text-violet-400 hover:bg-violet-500/10" },
};

export default function FutureDemo() {
  return (
    <section id="demo" className="py-28 px-6 relative">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-sky-500/4 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/5 text-amber-400 text-xs font-medium tracking-widest uppercase mb-6">
            <Clock className="w-3 h-3" />
            Coming Soon
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            Live SoftSaver System{" "}
            <span className="text-amber-400">Coming Soon</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            The resources below will be available as development progresses through
            each roadmap phase. This section is reserved for the live system links.
          </p>
        </div>

        {/* Main placeholder card */}
        <div className="glass-card rounded-3xl p-10 border border-amber-500/20 text-center max-w-2xl mx-auto mb-10">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/30 flex items-center justify-center mx-auto mb-6">
            <Monitor className="w-10 h-10 text-amber-400" />
          </div>
          <h3 className="text-white text-2xl font-bold mb-3">
            SoftSaver Live Platform
          </h3>
          <p className="text-slate-400 mb-6 leading-relaxed">
            The SoftSaver monitoring dashboard, real-time alert feed, and sensor
            network visualization will be hosted here. Expected availability:
            Post Phase 3 deployment.
          </p>
          <div className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 text-amber-400 font-medium cursor-default">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-sm">Demo URL — Placeholder</span>
          </div>
        </div>

        {/* Three sub-cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {placeholders.map((item) => {
            const Icon = item.icon;
            const c = colorMap[item.color];
            return (
              <div
                key={item.title}
                className={`rounded-3xl p-7 ${c.bg} border ${c.border} group hover:border-opacity-50 transition-all`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className={`w-6 h-6 ${c.icon}`} />
                  <h3 className="text-white font-semibold">{item.title}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{item.desc}</p>
                <button
                  disabled
                  className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium ${c.btn} transition-all cursor-not-allowed opacity-60`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {item.label} — Coming Soon
                </button>
              </div>
            );
          })}
        </div>

        {/* Contact / interest CTA */}
        <div className="mt-10 glass-card rounded-3xl p-8 border border-slate-700/30 text-center">
          <p className="text-slate-400 text-sm mb-3">
            Interested in the project, potential collaboration, or want to follow
            development updates?
          </p>
          <a
            href="mailto:test.ishyiga@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-sky-500/20"
          >
            <ExternalLink className="w-4 h-4" />
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
