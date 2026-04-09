import { config } from "@/lib/config";
import { ArrowRight, CheckCircle } from "lucide-react";

const promises = [
  "No long-term contracts",
  "48-hour first delivery",
  "Unlimited revisions",
  "Cancel anytime",
];

export function CTA() {
  return (
    <section className="py-28 bg-[#111827] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#06B6D4]/8 blur-[100px] rounded-full" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 mb-8">
          <span className="glow-dot" />
          <span className="text-[#06B6D4] text-xs font-medium font-body tracking-wide">
            Ready to reduce your CAC?
          </span>
        </div>

        <h2 className="font-heading font-black text-4xl md:text-6xl text-white leading-tight mb-6">
          Your next winning creative{" "}
          <span className="text-[#06B6D4]">starts here.</span>
        </h2>

        <p className="text-gray-400 font-body text-lg max-w-xl mx-auto mb-10">
          Join {config.hero.socialProof?.replace("Trusted by ", "") || "500+ DTC brands"} using Adcrate to slash their CAC and supercharge growth — one minimalist creative at a time.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href="/signup"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#06B6D4] hover:bg-[#0891b2] text-white font-heading font-bold text-base transition-all duration-200 shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5"
          >
            {config.hero.cta.text}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/15 text-gray-300 hover:text-white hover:border-white/30 font-heading font-medium text-base transition-all duration-200"
          >
            View Pricing
          </a>
        </div>

        {/* Promises */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {promises.map((p) => (
            <div key={p} className="flex items-center gap-1.5 text-gray-400 text-sm font-body">
              <CheckCircle className="w-4 h-4 text-[#06B6D4]" />
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
