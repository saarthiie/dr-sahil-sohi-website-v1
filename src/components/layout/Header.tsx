"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccessibility } from "@/context/AccessibilityContext";
import { WHATSAPP_LINK, WHATSAPP_NUMBER, EMERGENCY_PHONE } from "@/db/seed-data";
import { SocialLinks } from "@/components/social/SocialLinks";
import {
  PhoneCall,
  Calendar,
  Menu,
  X,
  Eye,
  Type,
  ShieldCheck,
  MapPin,
  Activity,
  MessageCircle,
} from "lucide-react";

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const { fontSize, setFontSize, contrastMode, setContrastMode } = useAccessibility();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Dr. Sohi", href: "/about" },
    { name: "3D Specialties", href: "/specialties" },
    { name: "Treatments", href: "/treatments" },
    { name: "Reviews", href: "/testimonials" },
  ];

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    const timer = setTimeout(() => setMobileMenuOpen(false), 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  const cycleFontSize = () => {
    let next: "normal" | "large" | "xlarge" = "normal";
    if (fontSize === "normal") next = "large";
    else if (fontSize === "large") next = "xlarge";
    else next = "normal";
    setFontSize(next);
    const readable =
      next === "normal" ? "Normal (A)" : next === "large" ? "Large (A+)" : "Extra Large (A++)";
    setToastMessage(`✅ Text size changed to ${readable}`);
  };

  const toggleContrast = () => {
    const next = contrastMode === "normal" ? "high-contrast" : "normal";
    setContrastMode(next);
    setToastMessage(next === "high-contrast" ? "✅ High Contrast mode ON" : "✅ Normal contrast restored");
  };

  return (
    <>
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] bg-emerald-500 text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-2xl border-2 border-white/30 flex items-center gap-2 pointer-events-none">
          <span>{toastMessage}</span>
        </div>
      )}

      <header className="sticky top-0 z-50 w-full bg-slate-900/98 backdrop-blur-md border-b border-slate-800 text-white">
        {/* Top trust bar */}
        <div className="bg-slate-950 border-b border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="flex items-center gap-1.5 text-sky-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                US-Fellowship Trained — Univ. of Missouri, USA
              </span>
              <span className="hidden sm:flex items-center gap-1 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Fortis Escorts, Okhla Road, New Delhi
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5 bg-slate-800 px-2 py-1 rounded border border-slate-700">
                <button type="button" onClick={cycleFontSize} title="Cycle text size: A → A+ → A++" className="px-2 py-0.5 text-xs font-bold text-sky-300 hover:text-white hover:bg-sky-600 rounded transition">
                  <Type className="w-3 h-3 inline mr-0.5" />
                  {fontSize === "normal" ? "A" : fontSize === "large" ? "A+" : "A++"}
                </button>
                <span className="text-slate-600 text-xs">|</span>
                <button type="button" onClick={toggleContrast} title="Toggle high-contrast mode" className="px-2 py-0.5 text-xs font-bold text-amber-300 hover:text-white hover:bg-amber-600 rounded transition">
                  <Eye className="w-3 h-3 inline mr-0.5" />
                  {contrastMode === "normal" ? "Contrast" : "High ✓"}
                </button>
              </div>
              <a href={EMERGENCY_PHONE} className="hidden md:flex items-center gap-1.5 text-emerald-400 font-semibold hover:text-emerald-300 transition">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{WHATSAPP_NUMBER}</span>
              </a>
              <div className="hidden md:block h-4 w-px bg-slate-800" />
              <SocialLinks variant="row" size="sm" className="hidden md:flex" />
            </div>
          </div>
        </div>

        {/* Main navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-sky-500/20 group-hover:scale-105 transition">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="text-base font-bold tracking-tight text-white leading-tight">
                  Dr. Sahil Sohi
                  <span className="ml-1.5 text-[10px] px-1.5 py-0.5 bg-sky-500/20 text-sky-300 border border-sky-500/30 rounded font-semibold uppercase tracking-wider hidden lg:inline-block">
                    USA Fellow
                  </span>
                </div>
                <div className="text-[11px] text-sky-400 font-medium leading-tight">Robotic Joint Replacement &amp; Spine</div>
              </div>
            </Link>

            {/* Desktop nav — lg and up */}
            <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link key={link.href} href={link.href} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${isActive ? "bg-sky-500/15 text-sky-400 border border-sky-500/30" : "text-slate-300 hover:text-white hover:bg-slate-800/70"}`}>
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500 hover:text-white transition" title="WhatsApp Consult">
                <MessageCircle className="w-4 h-4" />
              </a>
              <Link href="/book" className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white font-semibold text-sm shadow-lg shadow-sky-500/25 transition flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
            </div>

            {/* Mobile controls */}
            <div className="flex lg:hidden items-center gap-2">
              <Link href="/book" className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold shadow-md transition flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Book
              </Link>
              <button type="button" onClick={() => setMobileMenuOpen((v) => !v)} className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition" aria-label="Toggle navigation menu" aria-expanded={mobileMenuOpen}>
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-t border-slate-800 shadow-2xl">
            <nav className="px-4 pt-2 pb-4 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className={`flex items-center px-4 py-3 rounded-xl text-base font-semibold transition ${isActive ? "bg-sky-500/20 text-sky-400 border border-sky-500/30" : "text-slate-200 hover:bg-slate-800 hover:text-white"}`}>
                    {link.name}
                    {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-sky-400" />}
                  </Link>
                );
              })}
              <Link href="/book" onClick={() => setMobileMenuOpen(false)} className="flex items-center px-4 py-3 rounded-xl text-base font-semibold transition bg-sky-500/15 text-sky-400 border border-sky-500/30">
                <Calendar className="w-4 h-4 mr-2" />
                Book Appointment
              </Link>
            </nav>
            <div className="px-4 pb-5 border-t border-slate-800/80 pt-4 flex flex-col gap-2.5">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full py-3 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center gap-2 font-semibold text-sm">
                <MessageCircle className="w-4 h-4" />
                WhatsApp Dr. Sohi&apos;s Team
              </a>
              <a href={EMERGENCY_PHONE} className="w-full py-3 rounded-xl bg-slate-800 text-white flex items-center justify-center gap-2 font-semibold text-sm">
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                Call: {WHATSAPP_NUMBER}
              </a>
              <div className="pt-2 flex flex-col items-center">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">Follow Dr. Sohi</div>
                <SocialLinks variant="row" className="justify-center" />
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
