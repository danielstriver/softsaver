"use client";
import { Database, Brain, BarChart2, Megaphone, Smartphone } from "lucide-react";

const steps = [
  {
    icon: Database,
    number: 1,
    title: "Sensor Data Collection",
    subtitle: "Edge IoT Layer",
    points: [
      "Rain gauges record precipitation intensity every 60 seconds",
      "Soil moisture probes detect saturation thresholds",
      "Water-level sensors monitor river and drainage channels",
      "Data is compressed and transmitted via LoRaWAN / LTE",
    ],
    color: "sky",
  },
  {
    icon: Brain,
    number: 2,
    title: "AI Prediction Engine",
    subtitle: "Machine Learning Core",
    points: [
      "Recurrent neural network processes time-series sensor streams",
      "Models trained on historical flood and landslide events",
      "Anomaly detection flags deviations from safe baselines",
      "Confidence scoring on each prediction",
    ],
    color: "indigo",
  },
  {
    icon: BarChart2,
    number: 3,
    title: "Risk Classification",
    subtitle: "Decision Logic",
    points: [
      "Three-tier risk levels: Advisory / Watch / Emergency",
      "Geographic zone mapping for precise community targeting",
      "Threshold rules combined with ML probability scores",
      "Automated escalation when risk exceeds critical bounds",
    ],
    color: "violet",
  },
  {
    icon: Megaphone,
    number: 4,
    title: "Automated Alert Generation",
    subtitle: "Notification Engine",
    points: [
      "Multi-language alert messages generated per zone",
      "Priority routing: emergency responders before general public",
      "Fallback channels if primary delivery fails",
      "Audit log of every alert sent and delivery confirmation",
    ],
    color: "purple",
  },
  {
    icon: Smartphone,
    number: 5,
    title: "Communication With Users",
    subtitle: "Delivery Channels",
    points: [
      "Push notifications to mobile app subscribers",
      "SMS text alerts to registered phone numbers",
      "Emergency dashboard for authorities and responders",
      "Voice call robocasting for critical emergencies",
    ],
    color: "emerald",
  },
];

const colorMap: Record<string, { num: string; icon: string; border: string; bg: string; dot: string }> = {
  sky: { num: "text-sky-400", icon: "text-sky-400 bg-sky-500/10 border-sky-500/30", border: "border-sky-500/20", bg: "bg-sky-500/5", dot: "bg-sky-400" },
  indigo: { num: "text-indigo-400", icon: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30", border: "border-indigo-500/20", bg: "bg-indigo-500/5", dot: "bg-indigo-400" },
  violet: { num: "text-violet-400", icon: "text-violet-400 bg-violet-500/10 border-violet-500/30", border: "border-violet-500/20", bg: "bg-violet-500/5", dot: "bg-violet-400" },
  purple: { num: "text-purple-400", icon: "text-purple-400 bg-purple-500/10 border-purple-500/30", border: "border-purple-500/20", bg: "bg-purple-500/5", dot: "bg-purple-400" },
  emerald: { num: "text-emerald-400", icon: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30", border: "border-emerald-500/20", bg: "bg-emerald-500/5", dot: "bg-emerald-400" },
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 text-indigo-400 text-xs font-medium tracking-widest uppercase mb-6">
            Technical Workflow
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            How <span className="gradient-text">SoftSaver</span> Works
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            A five-stage pipeline transforms raw environmental readings into
            precisely targeted, time-critical alerts.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            const c = colorMap[step.color];
            return (
              <div
                key={step.number}
                className={`glass-card rounded-3xl p-7 border ${c.border} hover:border-opacity-60 transition-all group flex flex-col`}
              >
                {/* Header row */}
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center flex-shrink-0 ${c.icon}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className={`text-xs font-bold tracking-widest uppercase ${c.num} mb-1 opacity-60`}>
                      Step {String(step.number).padStart(2, "0")}
                    </div>
                    <h3 className="text-white font-semibold text-base leading-tight group-hover:text-sky-100 transition-colors">
                      {step.title}
                    </h3>
                    <p className={`text-xs mt-0.5 ${c.num} opacity-70`}>{step.subtitle}</p>
                  </div>
                </div>

                {/* Points */}
                <ul className="space-y-2.5 flex-1">
                  {step.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-400">
                      <span className={`w-1.5 h-1.5 rounded-full ${c.dot} mt-1.5 flex-shrink-0`} />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* Placeholder 6th card to balance 3-col grid */}
          <div className="glass-card rounded-3xl p-7 border border-slate-700/30 flex flex-col items-center justify-center text-center md:col-span-2 lg:col-span-1">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center mb-4 shadow-xl shadow-sky-500/30 animate-pulse-glow">
              <span className="text-white font-bold text-lg">∞</span>
            </div>
            <p className="text-slate-300 font-semibold mb-2">Continuous Loop</p>
            <p className="text-slate-500 text-sm leading-relaxed">
              The system monitors 24 / 7, learning from each event to improve
              future prediction accuracy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
