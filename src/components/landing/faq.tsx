"use client";
import { config } from "@/lib/config";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 bg-[#F9FAFB]">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-[#06B6D4] font-heading font-semibold text-sm uppercase tracking-widest mb-4">
            FAQ
          </span>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-[#111827] leading-tight">
            Questions? We've got answers.
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-2">
          {config.faq.map((item, i) => (
            <div
              key={i}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                open === i
                  ? "bg-[#111827] border-[#111827] shadow-xl shadow-black/10"
                  : "bg-white border-gray-100 hover:border-gray-200"
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-7 py-5 text-left"
              >
                <span
                  className={`font-heading font-semibold text-base ${
                    open === i ? "text-white" : "text-[#111827]"
                  }`}
                >
                  {item.question}
                </span>
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ml-4 transition-colors ${
                    open === i
                      ? "bg-[#06B6D4]/20 text-[#06B6D4]"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {open === i ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </div>
              </button>

              {open === i && (
                <div className="px-7 pb-6">
                  <p className="text-gray-400 font-body text-sm leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions? */}
        <div className="mt-12 text-center">
          <p className="text-[#4B5563] font-body text-sm">
            Still have questions?{" "}
            <a href="mailto:hello@adcrate.io" className="text-[#06B6D4] font-semibold hover:underline">
              Email our team →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
