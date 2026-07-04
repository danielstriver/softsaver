"use client";
import { FlaskConical, RadioTower, Cpu, Users } from "lucide-react";

const phases = [
  {
    icon: FlaskConical,
    phase: "Phase 1",
    title: "Research & Prototype Design",
    status: "In Progress",
    statusColor: "text-sky-400 bg-sky-500/10 border-sky-500/30",
    color: "sky",
    items: [
      "Literature review of existing early warning systems",
      "Field study of risk zones in Rwanda",
      "Sensor selection and IoT architecture design",
      "AI model architecture planning",
      "Communication protocol selection",
    ],
  },
  {
    icon: RadioTower,
    phase: "Phase 2",
    title: "IoT Sensor Deployment",
    status: "Planned",
    statusColor: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30",
    color: "indigo",
    items: [
      "Hardware procurement and firmware development",
      "Pilot sensor installation at high-risk sites",
      "LoRaWAN network gateway configuration",
      "Real-time data ingestion pipeline setup",
      "Data quality validation and calibration",
    ],
  },
  {
    icon: Cpu,
    phase: "Phase 3",
    title: "AI Prediction Model Development",
    status: "Planned",
    statusColor: "text-violet-400 bg-violet-500/10 border-violet-500/30",
    color: "violet",
    items: [
      "Training dataset curation from historical disaster records",
      "LSTM model training for time-series prediction",
      "Anomaly detection algorithm integration",
      "Risk classification threshold calibration",
      "Model evaluation and accuracy benchmarking",
    ],
  },
  {
    icon: Users,
    phase: "Phase 4",
    title: "Community Testing & Scaling",
    status: "Future",
    statusColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    color: "emerald",
    items: [
      "Pilot community onboarding and training",
      "SMS + mobile alert system field testing",
      "Authority dashboard deployment",
      "System performance evaluation under real conditions",
      "Open-source release and replication toolkit",
    ],
  },
];

const colorMap: Record<string, { line: string; dot: string; icon: string; bg: string; border: string }> = {
  sky: { line: "bg-sky-500", dot: "bg-sky-400 shadow-sky-400/50", icon: "text-sky-400 bg-sky-500/10 border-sky-500/30", bg: "bg-sky-500/5", border: "border-sky-500/20" },
  indigo: { line: "bg-indigo-500", dot: "bg-indigo-400 shadow-indigo-400/50", icon: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30", bg: "bg-indigo-500/5", border: "border-indigo-500/20" },
  violet: { line: "bg-violet-500", dot: "bg-violet-400 shadow-violet-400/50", icon: "text-violet-400 bg-violet-500/10 border-violet-500/30", bg: "bg-violet-500/5", border: "border-violet-500/20" },
  emerald: { line: "bg-emerald-500", dot: "bg-emerald-400 shadow-emerald-400/50", icon: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30", bg: "bg-emerald-500/5", border: "border-emerald-500/20" },
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/5 text-sky-400 text-xs font-medium tracking-widest uppercase mb-6">
            Implementation Roadmap
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            From Concept to{" "}
            <span className="gradient-text">Deployment</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            A phased approach that builds confidence at each stage before
            expanding to full community deployment.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-sky-500 via-violet-500 to-emerald-500 opacity-20 hidden md:block" />

          <div className="space-y-6">
            {phases.map((phase, i) => {
              const Icon = phase.icon;
              const c = colorMap[phase.color];
              return (
                <div key={phase.phase} className="relative flex gap-6 md:gap-8">
                  {/* Timeline dot */}
                  <div className="hidden md:flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full ${c.dot} shadow-lg mt-7 flex-shrink-0 relative z-10`} />
                  </div>

                  {/* Card */}
                  <div className={`flex-1 rounded-3xl p-7 ${c.bg} border ${c.border} group hover:border-opacity-50 transition-all`}>
                    <div className="flex items-start gap-4 mb-5">
                      <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center flex-shrink-0 ${c.icon}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="text-xs font-bold tracking-widest uppercase text-slate-500">
                            {phase.phase}
                          </span>
                          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${phase.statusColor}`}>
                            {phase.status}
                          </span>
                        </div>
                        <h3 className="text-white font-semibold text-lg mt-1 group-hover:text-sky-100 transition-colors">
                          {phase.title}
                        </h3>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {phase.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-400">
                          <span className={`w-1.5 h-1.5 rounded-full ${c.dot.split(" ")[0]} mt-1.5 flex-shrink-0`} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
