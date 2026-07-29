"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Calendar, ShieldCheck, Sparkles } from "lucide-react";
import { ConditionFAQ, FAQItem as FaqItem } from "@/components/faqs/ConditionFAQ";

interface SpecialtyCardProps {
  id: string;
  title: string;
  subtitle: string;
  seoKeywords: string[];
  content: string;
  icon: string;
  recoveryTime: string;
  hospitalStay: string;
  anesthesia: string;
  benefits: string[];
  faqs: FaqItem[];
}

export const SpecialtyCard: React.FC<SpecialtyCardProps> = ({
  id,
  title,
  subtitle,
  seoKeywords,
  content,
  icon,
  recoveryTime,
  hospitalStay,
  anesthesia,
  benefits,
  faqs,
}) => {
  return (
    <div id={id} className="scroll-mt-24 bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden p-6 sm:p-10 text-white space-y-8">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-800 pb-8">
        <div className="flex items-start gap-4">
          <span className="text-5xl p-4 bg-slate-950 rounded-2xl border border-slate-800 shrink-0">{icon}</span>
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {seoKeywords.map((kw, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 text-[11px] font-bold uppercase tracking-wider"
                >
                  📍 {kw}
                </span>
              ))}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">{title}</h2>
            <p className="text-sm text-emerald-400 font-semibold">{subtitle}</p>
          </div>
        </div>

        <Link
          href="/book"
          className="cta-btn py-3.5 px-6 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-white font-extrabold text-sm shadow-xl shadow-sky-500/20 transition shrink-0 flex items-center justify-center gap-2 group"
        >
          <Calendar className="w-4 h-4 group-hover:rotate-12 transition" />
          <span>Book For This Procedure</span>
        </Link>
      </div>

      {/* Main Clinical Content & Recovery Metrics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Col: Explanation & Benefits (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <p className="text-base text-slate-300 leading-relaxed">{content}</p>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              US Fellowship Key Clinical Advantages:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm text-slate-300 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Recovery Timeline Card (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="text-xs font-bold text-sky-400 uppercase tracking-widest flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Expected Recovery &amp; Surgical Protocol
          </div>

          <div className="space-y-3 text-xs sm:text-sm divide-y divide-slate-900">
            <div className="flex justify-between py-2">
              <span className="text-slate-400 font-medium">Expected Walking Time:</span>
              <strong className="text-emerald-400 font-bold text-right">{recoveryTime}</strong>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-400 font-medium">Hospital Stay:</span>
              <strong className="text-white font-semibold text-right">{hospitalStay}</strong>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-400 font-medium">Anesthesia Type:</span>
              <strong className="text-sky-300 font-semibold text-right">{anesthesia}</strong>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-400 font-medium">Insurance Accepted:</span>
              <strong className="text-amber-300 font-bold text-right">100% Cashless TPA / CGHS</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Patient FAQ Accordion (smooth animated) */}
      <ConditionFAQ
        title={`Patient FAQs — ${title.split("(")[0].trim()}`}
        items={faqs}
        accentColor="sky"
      />

    </div>
  );
};
