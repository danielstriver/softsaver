"use client";
import { Network, Globe, Award } from "lucide-react";

const pillars = [
  {
    icon: Network,
    title: "Communication Technology at the Core",
    body: "SoftSaver is fundamentally a communication engineering project. The system's value is not the sensors alone, but the resilient, multi-channel communication network that delivers warnings reliably — even when infrastructure is compromised.",
  },
  {
    icon: Globe,
    title: "Networking, AI, and IoT Converged",
    body: "The project demonstrates how modern communication technologies — LoRaWAN networking, edge AI, mobile broadband, and SMS gateways — can be architected together to solve problems that no single technology could address alone.",
  },
  {
    icon: Award,
    title: "Global Social Impact",
    body: "SoftSaver directly addresses UN SDG 11 and 13 while creating replicable infrastructure for disaster-vulnerable regions worldwide. The project's open architecture allows adaptation to any region facing similar challenges.",
  },
];

export default function Competition() {
  return (
    <section id="competition" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/15 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/5 text-sky-400 text-xs font-medium tracking-widest uppercase mb-6">
            IEEE ComSoc Alignment
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            Why SoftSaver Fits the{" "}
            <span className="gradient-text">IEEE ComSoc Mission</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            The IEEE Communications Society champions communication technology
            that creates measurable human impact. SoftSaver embodies this mission
            at every layer of its design.
          </p>
        </div>

        {/* IEEE theme banner */}
        <div className="glass-card rounded-3xl p-8 mb-10 border border-sky-500/20 text-center max-w-3xl mx-auto">
          <div className="text-xs font-bold tracking-widest uppercase text-slate-500 mb-3">
            Competition Theme
          </div>
          <p className="text-white text-2xl md:text-3xl font-semibold leading-snug">
            &quot;Communication Technology{" "}
            <span className="gradient-text">Changing the World</span>&quot;
          </p>
          <p className="text-slate-400 text-sm mt-4 max-w-xl mx-auto">
            SoftSaver directly answers this call — it is communication technology
            engineered specifically to change the outcome of natural disasters
            for communities who have historically had no warning.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="glass-card rounded-3xl p-7 border border-sky-500/15 hover:border-sky-500/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 border border-sky-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5 text-sky-400" />
                </div>
                <h3 className="text-white font-semibold text-base mb-3 group-hover:text-sky-100 transition-colors">
                  {p.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{p.body}</p>
              </div>
            );
          })}
        </div>

        {/* Tech stack alignment */}
        <div className="mt-10 glass-card rounded-3xl p-8 border border-slate-700/30">
          <div className="text-center mb-6">
            <p className="text-xs font-bold tracking-widest uppercase text-slate-500">
              IEEE ComSoc Technology Areas Covered
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Wireless Sensor Networks",
              "Edge Computing",
              "Machine Learning",
              "Emergency Communications",
              "IoT Protocols (LoRaWAN)",
              "5G / LTE Integration",
              "Real-Time Systems",
              "Disaster Management",
              "Network Resilience",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-xl text-sm text-slate-300 border border-slate-600/40 bg-slate-800/30 hover:border-sky-500/40 hover:text-sky-300 transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
