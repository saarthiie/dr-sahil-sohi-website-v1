"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle, MessageCircleQuestion } from "lucide-react";

export interface FAQItem {
  q: string;
  a: string;
}

interface ConditionFAQProps {
  title?: string;
  items: FAQItem[];
  accentColor?: "sky" | "emerald" | "amber" | "red" | "purple";
}

const ACCENT_MAP: Record<string, { text: string; bg: string; border: string; ring: string }> = {
  sky: {
    text: "text-sky-400",
    bg: "bg-sky-500/10",
    border: "border-sky-500/25",
    ring: "hover:border-sky-500/50",
  },
  emerald: {
    text: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/25",
    ring: "hover:border-emerald-500/50",
  },
  amber: {
    text: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/25",
    ring: "hover:border-amber-500/50",
  },
  red: {
    text: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/25",
    ring: "hover:border-red-500/50",
  },
  purple: {
    text: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/25",
    ring: "hover:border-purple-500/50",
  },
};

export const ConditionFAQ: React.FC<ConditionFAQProps> = ({ title, items, accentColor = "sky" }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const accent = ACCENT_MAP[accentColor] || ACCENT_MAP.sky;

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="mt-6 pt-6 border-t border-slate-800/80 space-y-3">
      {title && (
        <h4 className={`text-xs font-bold ${accent.text} uppercase tracking-wider flex items-center gap-1.5 mb-3`}>
          <MessageCircleQuestion className="w-4 h-4" />
          <span>{title}</span>
        </h4>
      )}
      <div className="space-y-2">
        {items.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border overflow-hidden transition-all bg-slate-950/80 ${
                isOpen ? `${accent.border} ${accent.bg}` : `border-slate-800/80 ${accent.ring}`
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${idx}`}
                className="w-full p-4 text-left flex items-start justify-between gap-3 hover:bg-slate-900/40 transition group"
              >
                <span className="flex items-start gap-2.5 flex-1">
                  <HelpCircle
                    className={`w-4 h-4 shrink-0 mt-0.5 transition ${
                      isOpen ? accent.text : "text-slate-500 group-hover:text-slate-300"
                    }`}
                  />
                  <span
                    className={`text-sm font-bold leading-snug transition ${
                      isOpen ? "text-white" : "text-slate-200 group-hover:text-white"
                    }`}
                  >
                    {faq.q}
                  </span>
                </span>
                {isOpen ? (
                  <ChevronUp className={`w-4 h-4 shrink-0 mt-1 ${accent.text}`} />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0 mt-1 text-slate-500 group-hover:text-slate-300" />
                )}
              </button>

              <div
                id={`faq-panel-${idx}`}
                role="region"
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-4 pt-0 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 bg-slate-900/40">
                    <div className="pt-3">{faq.a}</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
