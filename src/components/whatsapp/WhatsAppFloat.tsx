"use client";

import React from "react";
import Link from "next/link";
import { WHATSAPP_LINK } from "@/db/seed-data";
import { MessageCircle, Calendar } from "lucide-react";

export const WhatsAppFloat: React.FC = () => {
  return (
    <>
      {/* Desktop floating WhatsApp button */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col items-end gap-2 group">
        <div className="bg-slate-900/90 text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 shadow-lg mb-1 opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0 pointer-events-none">
          💬 Chat with Dr. Sohi&apos;s Clinical Team
        </div>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/50 transition-all hover:scale-110 active:scale-95 border-2 border-white/20"
        >
          <MessageCircle className="w-8 h-8" />
        </a>
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 p-2.5 flex items-center gap-2 shadow-2xl">
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20 active:scale-95 transition"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Consult</span>
        </a>
        <Link
          href="/book"
          className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-sky-500/20 active:scale-95 transition"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Appointment</span>
        </Link>
      </div>
    </>
  );
};
