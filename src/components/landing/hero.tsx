import { config } from "@/lib/config";
import { ArrowRight, TrendingDown, BarChart3, Zap } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen bg-[#111827] overflow-hidden flex items-center">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Cyan glow blobs */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-[#06B6D4]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full bg-[#06B6D4]/6 blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-20 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Copy */}
          <div className="flex-1 max-w-2xl">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 mb-8">
              <span className="glow-dot" />
              <span className="text-[#06B6D4] text-xs font-medium font-body tracking-wide">
                {config.hero.socialProof}
              </span>
            </div>

            <h1 className="font-heading font-black text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-white">
              Ad creatives that{" "}
              <span className="relative inline-block">
                <span className="text-[#06B6D4]">slash your CAC</span>
                <span
                  className="absolute -bottom-1 left-0 w-full h-[3px] bg-[#06B6D4] rounded-full opacity-40"
                />
              </span>
              {" "}—<br />
              not your aesthetics.
            </h1>

            <p className="mt-6 text-gray-400 text-lg leading-relaxed max-w-xl font-body">
              {config.hero.subheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-10">
              <a
                href={config.hero.cta.href}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#06B6D4] hover:bg-[#0891b2] text-white font-heading font-semibold text-base transition-all duration-200 shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/30 hover:translate-y-[-1px]"
              >
                {config.hero.cta.text}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={config.hero.secondaryCta.href}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 text-gray-300 hover:text-white hover:border-white/30 font-heading font-medium text-base transition-all duration-200"
              >
                {config.hero.secondaryCta.text}
              </a>
            </div>

            <p className="mt-4 text-gray-500 text-sm font-body">
              No long-term contracts · 48-hour first delivery · {config.hero.rating}
            </p>
          </div>

          {/* Right: Floating Stats */}
          <div className="flex-shrink-0 w-full lg:w-auto">
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto lg:max-w-none">
              <div className="stat-card col-span-2 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-xs font-body uppercase tracking-wider">Avg. CAC Reduction</span>
                  <TrendingDown className="w-4 h-4 text-[#06B6D4]" />
                </div>
                <div className="flex items-end gap-2">
                  <span className="font-heading font-black text-4xl text-white">−38%</span>
                  <span className="text-[#06B6D4] text-sm font-medium pb-1 font-body">vs. prev. creative</span>
                </div>
                <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[62%] bg-gradient-to-r from-[#06B6D4] to-[#0891b2] rounded-full" />
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 text-xs font-body uppercase tracking-wider">Avg. ROAS</span>
                  <BarChart3 className="w-4 h-4 text-[#06B6D4]" />
                </div>
                <span className="font-heading font-black text-3xl text-white">3.4×</span>
                <p className="text-gray-500 text-xs font-body mt-1">Across all clients</p>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 text-xs font-body uppercase tracking-wider">Turnaround</span>
                  <Zap className="w-4 h-4 text-[#06B6D4]" />
                </div>
                <span className="font-heading font-black text-3xl text-white">48h</span>
                <p className="text-gray-500 text-xs font-body mt-1">First creative</p>
              </div>

              <div className="col-span-2 p-4 rounded-2xl bg-[#06B6D4]/10 border border-[#06B6D4]/25 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["AV", "LT", "MJ"].map((initials) => (
                    <div key={initials} className="w-8 h-8 rounded-full bg-[#111827] border-2 border-[#06B6D4]/30 flex items-center justify-center text-white font-heading font-bold text-[10px]">
                      {initials}
                    </div>
                  ))}
                </div>
                <p className="text-gray-300 text-xs font-body">
                  <span className="text-white font-semibold">500+ DTC brands</span> already scaling with Adcrate
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#F9FAFB] to-transparent pointer-events-none" />
    </section>
  );
}
