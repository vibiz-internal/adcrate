import { config } from "@/lib/config";
import { Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = config.testimonials as Array<{
    quote: string;
    name: string;
    role: string;
    company?: string;
    metric?: string;
  }>;

  return (
    <section id="testimonials" className="py-28 bg-[#111827] relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[#06B6D4]/5 blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-[#06B6D4] font-heading font-semibold text-sm uppercase tracking-widest mb-4">
            Client Results
          </span>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-white leading-tight">
            Real brands. Real numbers.
          </h2>
          <p className="mt-4 text-gray-400 font-body text-lg max-w-xl mx-auto">
            Don't take our word for it — here's what happened when our clients let minimalism do the work.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`relative p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                i === 1
                  ? "bg-[#06B6D4]/10 border-[#06B6D4]/30"
                  : "bg-white/5 border-white/10"
              }`}
            >
              {/* Metric badge */}
              {t.metric && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#06B6D4]/15 border border-[#06B6D4]/25 mb-5">
                  <span className="text-[#06B6D4] font-heading font-bold text-sm">{t.metric}</span>
                </div>
              )}

              {/* Quote icon */}
              <Quote className="w-5 h-5 text-[#06B6D4]/40 mb-4" />

              {/* Quote */}
              <p className="text-gray-200 font-body text-base leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#0891b2] flex items-center justify-center text-white font-heading font-bold text-xs">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="font-heading font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-gray-400 font-body text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {["GlowHaus Beauty", "NovaSport", "Verdant Goods", "LuxeBox", "PeakFuel"].map((brand) => (
            <span key={brand} className="text-gray-500 font-heading font-semibold text-sm tracking-wide hover:text-gray-300 transition-colors cursor-default">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
