import { config } from "@/lib/config";
import { Check, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="py-28 bg-[#F9FAFB]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-[#06B6D4] font-heading font-semibold text-sm uppercase tracking-widest mb-4">
            Pricing
          </span>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-[#111827] leading-tight">
            {config.pricing.headline}
          </h2>
          <p className="mt-4 text-[#4B5563] font-body text-lg">
            {config.pricing.subheadline}
          </p>
        </div>

        {/* Tiers */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {config.pricing.tiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "relative flex flex-col rounded-2xl border transition-all duration-300",
                tier.highlighted
                  ? "bg-[#111827] border-[#111827] shadow-2xl shadow-black/20 scale-[1.02]"
                  : "bg-white border-gray-100 hover:border-[#06B6D4]/30 hover:shadow-lg"
              )}
            >
              {tier.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#06B6D4] text-white text-xs font-heading font-semibold shadow-lg shadow-cyan-500/30">
                    <Zap className="w-3 h-3" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8 flex-1">
                {/* Name + Description */}
                <div className="mb-6">
                  <h3
                    className={cn(
                      "font-heading font-bold text-xl mb-1",
                      tier.highlighted ? "text-white" : "text-[#111827]"
                    )}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={cn(
                      "font-body text-sm",
                      tier.highlighted ? "text-gray-400" : "text-[#4B5563]"
                    )}
                  >
                    {tier.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-8 pb-8 border-b border-dashed border-gray-200/30">
                  <div className="flex items-end gap-1">
                    <span
                      className={cn(
                        "font-heading font-black text-5xl",
                        tier.highlighted ? "text-white" : "text-[#111827]"
                      )}
                    >
                      {tier.price}
                    </span>
                    <span
                      className={cn(
                        "font-body text-sm pb-2",
                        tier.highlighted ? "text-gray-400" : "text-[#4B5563]"
                      )}
                    >
                      {tier.period}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3.5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <div
                        className={cn(
                          "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                          tier.highlighted
                            ? "bg-[#06B6D4]/20 text-[#06B6D4]"
                            : "bg-[#111827]/5 text-[#111827]"
                        )}
                      >
                        <Check className="w-3 h-3" />
                      </div>
                      <span
                        className={cn(
                          "font-body text-sm leading-snug",
                          tier.highlighted ? "text-gray-300" : "text-[#4B5563]"
                        )}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="p-8 pt-0">
                <a
                  href={tier.cta.href}
                  className={cn(
                    "w-full inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-heading font-semibold text-sm transition-all duration-200",
                    tier.highlighted
                      ? "bg-[#06B6D4] hover:bg-[#0891b2] text-white shadow-lg shadow-cyan-500/20"
                      : "bg-[#111827] hover:bg-[#1f2937] text-white"
                  )}
                >
                  {tier.cta.text}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-[#4B5563] font-body text-sm mt-8">
          All plans include unlimited revisions · No long-term contracts · Cancel anytime
        </p>
      </div>
    </section>
  );
}
