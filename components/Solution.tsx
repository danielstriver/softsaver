"use client";
import { Cpu, Wifi, Bell, Shield, Activity } from "lucide-react";

const pipeline = [
  {
    icon: Wifi,
    step: "01",
    title: "Environmental Sensors",
    desc: "A distributed network of IoT sensors continuously monitors rain intensity, soil moisture, water levels, and slope stability across at-risk areas.",
    color: "sky",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Risk Analysis",
    desc: "Machine learning models trained on historical disaster data process incoming sensor readings in real time, identifying anomalous patterns that precede floods or landslides.",
    color: "indigo",
  },
  {
    icon: Activity,
    step: "03",
    title: "Communication Network",
    desc: "Risk assessments are routed through a resilient multi-channel communication layer — mobile networks, SMS gateways, and local mesh networks — to ensure delivery even in degraded conditions.",
    color: "violet",
  },
  {
    icon: Bell,
    step: "04",
    title: "Real-Time Alerts",
    desc: "Targeted notifications reach affected residents, local authorities, and emergency responders simultaneously — classified by severity and geographic zone.",
    color: "purple",
  },
  {
    icon: Shield,
    step: "05",
    title: "Community Protection",
    desc: "Actionable guidance enables timely evacuation decisions, emergency resource deployment, and coordinated disaster response — saving lives before the event peaks.",
    color: "emerald",
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; glow: string; line: string }> = {
  sky: { bg: "bg-sky-500/10", border: "border-sky-500/30", text: "text-sky-400", glow: "shadow-sky-500/20", line: "from-sky-500 to-indigo-500" },
  indigo: { bg: "bg-indigo-500/10", border: "border-indigo-500/30", text: "text-indigo-400", glow: "shadow-indigo-500/20", line: "from-indigo-500 to-violet-500" },
  violet: { bg: "bg-violet-500/10", border: "border-violet-500/30", text: "text-violet-400", glow: "shadow-violet-500/20", line: "from-violet-500 to-purple-500" },
  purple: { bg: "bg-purple-500/10", border: "border-purple-500/30", text: "text-purple-400", glow: "shadow-purple-500/20", line: "from-purple-500 to-emerald-500" },
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-400", glow: "shadow-emerald-500/20", line: "" },
};

export default function Solution() {
  return (
    <section id="solution" className="py-28 px-6 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-indigo-500/3 blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/5 text-sky-400 text-xs font-medium tracking-widest uppercase mb-6">
            The Solution
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            The SoftSaver{" "}
            <span className="gradient-text">Pipeline</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            From raw sensor readings to evacuation orders — a fully integrated
            pipeline that turns environmental data into coordinated
            life-saving action.
          </p>
        </div>

        {/* Pipeline */}
        <div className="relative">
          {pipeline.map((item, i) => {
            const Icon = item.icon;
            const c = colorMap[item.color];
            return (
              <div key={item.step} className="relative">
                <div className="flex gap-6 items-start">
                  {/* Left: step + connector */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-14 h-14 rounded-2xl ${c.bg} border ${c.border} flex items-center justify-center shadow-xl ${c.glow} flex-shrink-0 relative z-10`}
                    >
                      <Icon className={`w-6 h-6 ${c.text}`} />
                    </div>
                    {i < pipeline.length - 1 && (
                      <div className={`w-0.5 h-16 bg-gradient-to-b ${c.line} opacity-40 mt-2`} />
                    )}
                  </div>

                  {/* Right: content */}
                  <div className={`flex-1 glass-card rounded-3xl p-6 mb-4 border ${c.border} hover:border-opacity-60 transition-all group`}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-xs font-mono font-bold ${c.text} opacity-60`}>
                        {item.step}
                      </span>
                      <h3 className="text-white font-semibold text-lg group-hover:text-sky-100 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
