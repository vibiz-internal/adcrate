"use client";
import { config } from "@/lib/config";
import { authEnabled } from "@/lib/auth-client";

const authPaths = ["/login", "/signup", "/dashboard"];

export function Footer() {
  const links = authEnabled
    ? config.footer.links
    : config.footer.links.filter((l) => !authPaths.includes(l.href));

  return (
    <footer className="bg-[#111827] border-t border-white/5">
      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded-md bg-[#06B6D4] flex items-center justify-center text-white font-bold text-xs font-heading">
                A
              </span>
              <span className="font-heading font-bold text-lg text-white">
                {config.product.name}
              </span>
            </div>
            <p className="text-gray-400 font-body text-sm leading-relaxed">
              {config.product.tagline}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <p className="text-white font-heading font-semibold text-sm mb-1">Navigation</p>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-400 hover:text-white font-body text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href="#features" className="text-gray-400 hover:text-white font-body text-sm transition-colors">Features</a>
            <a href="#faq" className="text-gray-400 hover:text-white font-body text-sm transition-colors">FAQ</a>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="text-white font-heading font-semibold text-sm mb-1">Get in touch</p>
            <a href="mailto:hello@adcrate.io" className="text-gray-400 hover:text-[#06B6D4] font-body text-sm transition-colors">
              hello@adcrate.io
            </a>
            <p className="text-gray-500 font-body text-xs mt-2 max-w-[180px]">
              Typically reply within 2 business hours.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-5 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 font-body text-xs">{config.footer.copyright}</p>
          <p className="text-gray-600 font-body text-xs">{config.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
