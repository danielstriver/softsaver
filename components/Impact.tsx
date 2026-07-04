"use client";
import { Heart, TreePine, Map, TrendingUp } from "lucide-react";

const impacts = [
  {
    icon: Heart,
    title: "Saving Lives Through Earlier Warnings",
    body: "Every extra hour of warning time exponentially increases survival rates. SoftSaver's predictive approach aims to turn the warning window from minutes to hours — giving communities real time to act.",
    metric: "Hours of lead time",
    color: "rose",
  },
  {
    icon: TreePine,
    title: "Strengthening Disaster Preparedness",
    body: "Beyond acute alerts, SoftSaver provides historical dashboards and community risk maps that enable proactive infrastructure improvements and community education programs.",
    metric: "Proactive preparedness",
    color: "emerald",
  },
  {
    icon: Map,
    title: "Serving Rural & Vulnerable Communities",
    body: "Designed explicitly for communities with limited infrastructure — intermittent power, poor cellular coverage, low smartphone penetration — SoftSaver reaches those who need it most.",
    metric: "No infrastructure barrier",
    color: "sky",
  },
  {
    icon: TrendingUp,
    title: "Scalable Beyond Rwanda",
    body: "The open, modular architecture means SoftSaver can be replicated in any flood or landslide-prone region globally. Phase-4 roadmap includes templated community deployments across Sub-Saharan Africa and Southeast Asia.",
    metric: "Global replicability",
    color: "violet",
  },
];

const colorMap: Record<string, { icon: string; bg: string; border: string; metric: string }> = {
  rose: { icon: "text-rose-400", bg: "bg-rose-500/8", border: "border-rose-500/20", metric: "text-rose-400" },
  emerald: { icon: "text-emerald-400", bg: "bg-emerald-500/8", border: "border-emerald-500/20", metric: "text-emerald-400" },
  sky: { icon: "text-sky-400", bg: "bg-sky-500/8", border: "border-sky-500/20", metric: "text-sky-400" },
  violet: { icon: "text-violet-400", bg: "bg-violet-500/8", border: "border-violet-500/20", metric: "text-violet-400" },
};

export default function Impact() {
  return (
    <section id="impact" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-emerald-400 text-xs font-medium tracking-widest uppercase mb-6">
            Social Impact
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            Technology in Service of{" "}
            <span className="text-emerald-400">People</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            SoftSaver measures success not in lines of code, but in lives
            protected, communities empowered, and disasters averted.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {impacts.map((item) => {
            const Icon = item.icon;
            const c = colorMap[item.color];
            return (
              <div
                key={item.title}
                className={`rounded-3xl p-8 ${c.bg} border ${c.border} group hover:border-opacity-50 transition-all`}
              >
                <div className="flex items-start gap-5">
                  <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${c.icon}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-sky-100 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{item.body}</p>
                    <div className={`inline-flex items-center gap-1.5 text-xs font-medium ${c.metric}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {item.metric}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* SDG callout */}
        <div className="glass-card rounded-3xl p-8 border border-slate-700/30 text-center">
          <p className="text-xs font-bold tracking-widest uppercase text-slate-500 mb-3">
            UN Sustainable Development Goals Alignment
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { code: "SDG 3", label: "Good Health & Well-Being" },
              { code: "SDG 9", label: "Industry, Innovation & Infrastructure" },
              { code: "SDG 11", label: "Sustainable Cities & Communities" },
              { code: "SDG 13", label: "Climate Action" },
            ].map((sdg) => (
              <div
                key={sdg.code}
                className="px-4 py-2 rounded-xl border border-slate-600/40 bg-slate-800/30 text-sm"
              >
                <span className="text-sky-400 font-semibold">{sdg.code}</span>
                <span className="text-slate-400 ml-1.5">{sdg.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
