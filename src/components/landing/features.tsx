import { config } from "@/lib/config";
import {
  TrendingDown,
  Palette,
  BarChart3,
  Zap,
  Layers,
  ShieldCheck,
  LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  TrendingDown,
  Palette,
  BarChart3,
  Zap,
  Layers,
  ShieldCheck,
};

export function Features() {
  return (
    <section id="features" className="py-28 bg-[#F9FAFB]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-20">
          <span className="inline-block text-[#06B6D4] font-heading font-semibold text-sm uppercase tracking-widest mb-4">
            Why Adcrate
          </span>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-[#111827] leading-tight">
            Everything your ads need to{" "}
            <span className="text-[#06B6D4]">perform</span>.
          </h2>
          <p className="mt-5 text-[#4B5563] text-lg font-body leading-relaxed">
            We combine scroll-stopping design with conversion strategy — so your creatives don't just look great, they drive real growth.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {config.features.map((feature, idx) => {
            const Icon = iconMap[feature.icon] || Zap;
            const isFeatured = idx === 0;

            return (
              <div
                key={feature.title}
                className={`group relative rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 ${
                  isFeatured
                    ? "bg-[#111827] border-[#111827] text-white md:col-span-2 lg:col-span-1"
                    : "bg-white border-gray-100 hover:border-[#06B6D4]/30"
                }`}
              >
                <div className="p-8">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                      isFeatured
                        ? "bg-[#06B6D4]/20 text-[#06B6D4]"
                        : "bg-[#111827]/5 text-[#111827] group-hover:bg-[#06B6D4]/10 group-hover:text-[#06B6D4] transition-colors"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3
                    className={`font-heading font-bold text-xl mb-3 ${
                      isFeatured ? "text-white" : "text-[#111827]"
                    }`}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className={`font-body text-sm leading-relaxed ${
                      isFeatured ? "text-gray-400" : "text-[#4B5563]"
                    }`}
                  >
                    {feature.description}
                  </p>

                  {isFeatured && (
                    <div className="mt-6 inline-flex items-center gap-2 text-[#06B6D4] text-sm font-heading font-semibold">
                      <span className="glow-dot" />
                      Core benefit
                    </div>
                  )}
                </div>

                {/* Subtle accent corner */}
                {!isFeatured && (
                  <div className="absolute top-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px] border-t-gray-50 group-hover:border-t-[#06B6D4]/10 transition-colors rounded-tr-2xl" />
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom proof strip */}
        <div className="mt-16 py-8 px-8 rounded-2xl bg-[#111827] flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-heading font-bold text-white text-xl text-center md:text-left">
            Join 500+ DTC brands already scaling their creative output.
          </p>
          <a
            href="/signup"
            className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#06B6D4] hover:bg-[#0891b2] text-white font-heading font-semibold text-sm transition-all duration-200 shadow-lg shadow-cyan-500/20"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
}
