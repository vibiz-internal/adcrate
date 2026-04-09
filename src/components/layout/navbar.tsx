"use client";
import { config } from "@/lib/config";
import { authEnabled } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#111827]/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <span className="w-7 h-7 rounded-md bg-[#06B6D4] flex items-center justify-center text-white font-bold text-xs font-heading">
            A
          </span>
          <span className="font-heading font-bold text-lg text-white tracking-tight">
            {config.product.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
          >
            Features
          </a>
          <a
            href="#testimonials"
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
          >
            Results
          </a>
          <a
            href="#pricing"
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
          >
            Pricing
          </a>
          <a
            href="#faq"
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
          >
            FAQ
          </a>
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          {authEnabled && (
            <a
              href="/login"
              className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
            >
              Log in
            </a>
          )}
          <a
            href="/signup"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-[#06B6D4] hover:bg-[#0891b2] text-white text-sm font-semibold font-heading transition-colors shadow-lg shadow-cyan-500/20"
          >
            {config.hero.cta.text}
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-gray-300 hover:text-white transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#111827] border-t border-white/10 px-6 py-6 flex flex-col gap-5">
          <a href="#features" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setMobileOpen(false)}>Features</a>
          <a href="#testimonials" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setMobileOpen(false)}>Results</a>
          <a href="#pricing" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setMobileOpen(false)}>Pricing</a>
          <a href="#faq" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setMobileOpen(false)}>FAQ</a>
          <div className="flex flex-col gap-3 pt-2 border-t border-white/10">
            {authEnabled && <a href="/login" className="text-gray-300 hover:text-white text-sm font-medium">Log in</a>}
            <a href="/signup" className="inline-flex justify-center px-4 py-2.5 rounded-lg bg-[#06B6D4] text-white text-sm font-semibold font-heading">
              {config.hero.cta.text}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
