"use client";
import { CloudRain, Droplets, Waves, Brain, BarChart3, Smartphone, MessageSquare, Monitor, User, Shield, Siren } from "lucide-react";

const layers = [
  {
    id: "iot",
    label: "IoT Sensor Layer",
    sublabel: "Environmental Data Collection",
    color: "sky",
    nodes: [
      { icon: CloudRain, label: "Rain Sensors", desc: "Precipitation rate & intensity" },
      { icon: Droplets, label: "Soil Moisture Sensors", desc: "Saturation & water content" },
      { icon: Waves, label: "Water Level Sensors", desc: "River & drainage monitoring" },
    ],
  },
  {
    id: "ai",
    label: "AI Processing Layer",
    sublabel: "Intelligence & Risk Assessment",
    color: "indigo",
    nodes: [
      { icon: Brain, label: "ML Prediction Model", desc: "Recurrent neural network (LSTM)" },
      { icon: BarChart3, label: "Risk Assessment Engine", desc: "Threat scoring & classification" },
    ],
  },
  {
    id: "comm",
    label: "Communication Layer",
    sublabel: "Alert Delivery Infrastructure",
    color: "violet",
    nodes: [
      { icon: Smartphone, label: "Mobile Push Notifications", desc: "App-based real-time alerts" },
      { icon: MessageSquare, label: "SMS Alert Gateway", desc: "Cellular text fallback" },
      { icon: Monitor, label: "Emergency Dashboard", desc: "Authority command interface" },
    ],
  },
  {
    id: "user",
    label: "User Layer",
    sublabel: "Beneficiaries & Responders",
    color: "emerald",
    nodes: [
      { icon: User, label: "Residents", desc: "Community members in risk zones" },
      { icon: Shield, label: "Local Authorities", desc: "Municipal disaster management" },
      { icon: Siren, label: "Emergency Responders", desc: "First responders & rescue teams" },
    ],
  },
];

const colorMap: Record<string, {
  label: string; bg: string; border: string; icon: string; nodeBg: string; nodeBorder: string; connector: string;
}> = {
  sky: { label: "text-sky-400", bg: "bg-sky-500/8", border: "border-sky-500/30", icon: "text-sky-400", nodeBg: "bg-sky-500/10", nodeBorder: "border-sky-500/25", connector: "from-sky-500 to-indigo-500" },
  indigo: { label: "text-indigo-400", bg: "bg-indigo-500/8", border: "border-indigo-500/30", icon: "text-indigo-400", nodeBg: "bg-indigo-500/10", nodeBorder: "border-indigo-500/25", connector: "from-indigo-500 to-violet-500" },
  violet: { label: "text-violet-400", bg: "bg-violet-500/8", border: "border-violet-500/30", icon: "text-violet-400", nodeBg: "bg-violet-500/10", nodeBorder: "border-violet-500/25", connector: "from-violet-500 to-emerald-500" },
  emerald: { label: "text-emerald-400", bg: "bg-emerald-500/8", border: "border-emerald-500/30", icon: "text-emerald-400", nodeBg: "bg-emerald-500/10", nodeBorder: "border-emerald-500/25", connector: "" },
};

export default function Architecture() {
  return (
    <section id="architecture" className="py-28 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 text-indigo-400 text-xs font-medium tracking-widest uppercase mb-6">
            System Design
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            System <span className="gradient-text">Architecture</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            A layered architecture designed for reliability, scalability, and
            graceful degradation under adverse conditions.
          </p>
        </div>

        {/* Architecture diagram */}
        <div className="max-w-4xl mx-auto space-y-0">
          {layers.map((layer, li) => {
            const c = colorMap[layer.color];
            return (
              <div key={layer.id}>
                {/* Layer card */}
                <div className={`rounded-3xl p-7 ${c.bg} border ${c.border}`}>
                  {/* Layer header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`h-0.5 w-6 ${c.border.replace("border-", "bg-")} opacity-60`} />
                    <div>
                      <div className={`text-xs font-bold tracking-widest uppercase ${c.label} opacity-60`}>
                        Layer {li + 1}
                      </div>
                      <div className="text-white font-semibold text-base">{layer.label}</div>
                      <div className="text-slate-500 text-xs">{layer.sublabel}</div>
                    </div>
                  </div>

                  {/* Nodes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {layer.nodes.map((node) => {
                      const NIcon = node.icon;
                      return (
                        <div
                          key={node.label}
                          className={`flex items-center gap-3 p-4 rounded-2xl ${c.nodeBg} border ${c.nodeBorder}`}
                        >
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${c.nodeBg} flex-shrink-0`}>
                            <NIcon className={`w-4 h-4 ${c.icon}`} />
                          </div>
                          <div>
                            <div className="text-white text-sm font-medium leading-tight">{node.label}</div>
                            <div className="text-slate-500 text-xs mt-0.5">{node.desc}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Connector arrow */}
                {li < layers.length - 1 && (
                  <div className="flex flex-col items-center py-2">
                    <div className={`w-0.5 h-8 bg-gradient-to-b ${c.connector} opacity-50`} />
                    <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-indigo-500/50 -mt-px" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-10 glass-card rounded-2xl p-5 max-w-4xl mx-auto border border-slate-700/30">
          <p className="text-xs text-slate-500 text-center">
            Data flows top-to-bottom in real time.{" "}
            <span className="text-sky-400">IoT sensors</span> feed the{" "}
            <span className="text-indigo-400">AI layer</span>, which routes risk scores through the{" "}
            <span className="text-violet-400">communication layer</span> to{" "}
            <span className="text-emerald-400">end users</span>. Each layer is independently deployable and replaceable.
          </p>
        </div>
      </div>
    </section>
  );
}
