"use client";
import { Zap, DollarSign, Globe2, MessageSquare } from "lucide-react";

const innovations = [
  {
    icon: Zap,
    title: "Prediction, Not Just Detection",
    body: "Traditional systems detect disasters once they begin. SoftSaver's AI models identify the environmental precursors — rising soil saturation, accelerating water levels — to issue warnings hours before impact, enabling real evacuation windows.",
    badge: "AI-First",
    color: "sky",
  },
  {
    icon: DollarSign,
    title: "Affordable Scalable IoT",
    body: "Off-the-shelf microcontrollers, open-source firmware, and LoRaWAN radio allow sensor deployment at a fraction of the cost of proprietary systems. A community can begin with a handful of nodes and expand incrementally.",
    badge: "Low Cost",
    color: "emerald",
  },
  {
    icon: Globe2,
    title: "Designed for Limited Resources",
    body: "SoftSaver is engineered for real-world constraints: intermittent power, poor cellular coverage, low digital literacy. SMS fallback, offline edge processing, and solar-powered sensors ensure the system works where it matters most.",
    badge: "Inclusive",
    color: "violet",
  },
  {
    icon: MessageSquare,
    title: "Communication-Centered Response",
    body: "The project treats communication as a first-class engineering requirement — not an afterthought. Multi-channel delivery, message prioritization, and role-specific alerts ensure the right information reaches the right people instantly.",
    badge: "IEEE ComSoc Aligned",
    color: "indigo",
  },
];

const colorMap: Record<string, { bg: string; border: string; icon: string; badge: string; line: string }> = {
  sky: { bg: "bg-sky-500/8", border: "border-sky-500/25", icon: "text-sky-400", badge: "bg-sky-500/15 text-sky-300 border-sky-500/30", line: "bg-sky-400" },
  emerald: { bg: "bg-emerald-500/8", border: "border-emerald-500/25", icon: "text-emerald-400", badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30", line: "bg-emerald-400" },
  violet: { bg: "bg-violet-500/8", border: "border-violet-500/25", icon: "text-violet-400", badge: "bg-violet-500/15 text-violet-300 border-violet-500/30", line: "bg-violet-400" },
  indigo: { bg: "bg-indigo-500/8", border: "border-indigo-500/25", icon: "text-indigo-400", badge: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30", line: "bg-indigo-400" },
};

export default function Innovation() {
  return (
    <section id="innovation" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-950/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/5 text-violet-400 text-xs font-medium tracking-widest uppercase mb-6">
            Why SoftSaver Is Different
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            Built for <span className="gradient-text">Real Impact</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            SoftSaver isn&apos;t a lab experiment. It is designed from the ground up
            around the specific constraints and needs of vulnerable communities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {innovations.map((item) => {
            const Icon = item.icon;
            const c = colorMap[item.color];
            return (
              <div
                key={item.title}
                className={`rounded-3xl p-8 ${c.bg} border ${c.border} hover:border-opacity-50 transition-all group relative overflow-hidden`}
              >
                {/* Decorative line */}
                <div className={`absolute left-0 top-8 bottom-8 w-0.5 ${c.line} opacity-30 rounded-full`} />

                <div className="pl-6">
                  <div className="flex items-center gap-3 mb-5">
                    <Icon className={`w-7 h-7 ${c.icon}`} />
                    <span className={`text-xs font-medium px-3 py-1 rounded-full border ${c.badge}`}>
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold text-xl mb-3 group-hover:text-sky-100 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">{item.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
