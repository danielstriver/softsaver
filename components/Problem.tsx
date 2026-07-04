"use client";
import { AlertTriangle, Clock, Radio, Users } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Warnings Arrive Too Late",
    body: "Traditional disaster response systems often issue warnings only after a disaster has already begun. Communities in mountainous or flood-prone regions receive alerts with minutes — not hours — to react, leaving no time for safe evacuation.",
    color: "from-red-500/20 to-orange-500/10",
    border: "border-red-500/20",
    iconColor: "text-red-400",
  },
  {
    icon: Users,
    title: "Vulnerable Communities Left Behind",
    body: "Rural and under-resourced communities — like many in Rwanda — often lack access to sophisticated monitoring infrastructure. Geographic isolation means that by the time information reaches them, it is already too late to act.",
    color: "from-orange-500/20 to-amber-500/10",
    border: "border-orange-500/20",
    iconColor: "text-orange-400",
  },
  {
    icon: Radio,
    title: "Fragmented Communication Channels",
    body: "Existing warning systems rely on siloed infrastructure — television, radio, or manual patrols — that fail under the exact conditions they are needed most. Network outages, power failures, and poor coverage compound the danger.",
    color: "from-amber-500/20 to-yellow-500/10",
    border: "border-amber-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: AlertTriangle,
    title: "Reactive, Not Predictive",
    body: "Most systems detect a disaster after it has started. The critical window for saving lives lies in prediction — identifying the environmental conditions that will lead to a flood or landslide before it occurs.",
    color: "from-yellow-500/20 to-lime-500/10",
    border: "border-yellow-500/20",
    iconColor: "text-yellow-400",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="py-28 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-500/30 bg-red-500/5 text-red-400 text-xs font-medium tracking-widest uppercase mb-6">
            The Problem
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            When Warning Systems{" "}
            <span className="text-red-400">Fail Communities</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Across flood-prone and landslide-vulnerable regions, inadequate early
            warning infrastructure turns predictable disasters into
            unpreventable tragedies.
          </p>
        </div>

        {/* Stat callout */}
        <div className="glass-card rounded-3xl p-8 mb-14 text-center max-w-3xl mx-auto border border-red-500/15">
          <p className="text-slate-400 text-base leading-relaxed">
            <span className="text-white font-semibold text-xl block mb-2">
              90% of disaster deaths are preventable
            </span>
            with adequate early warning and communication systems — yet
            millions of people in vulnerable regions remain unprotected due to
            technology gaps and communication failures.
          </p>
        </div>

        {/* Problem cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {problems.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className={`rounded-3xl p-7 bg-gradient-to-br ${p.color} border ${p.border} hover:border-opacity-40 transition-all group`}
              >
                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 ${p.iconColor}`} />
                </div>
                <h3 className="text-white font-semibold text-lg mb-3">
                  {p.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{p.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
