"use client";

import React from "react";
import Link from "next/link";
import { WHATSAPP_LINK } from "@/db/seed-data";
import { Award, ShieldCheck, Activity, Users, Building2, Star, CheckCircle2, Calendar, MessageCircle } from "lucide-react";

export const TrustBadges: React.FC = () => {
  const stats = [
    { icon: <Award className="w-6 h-6 text-sky-400" />, value: "8+ Years", label: "Clinical Expertise", desc: "Advanced Orthopedic & Trauma Care" },
    { icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />, value: "USA Fellowship", label: "Univ. of Missouri, Columbia", desc: "Trained in Joint Replacement & Arthroscopy" },
    { icon: <Activity className="w-6 h-6 text-sky-400" />, value: "1000+", label: "Successful Procedures", desc: "Robotic Knee, Hip & Spine Operations" },
    { icon: <Users className="w-6 h-6 text-emerald-400" />, value: "4.9 / 5.0", label: "Patient Satisfaction", desc: "248+ Verified Google Reviews" },
  ];

  return (
    <section className="py-12 sm:py-16 bg-slate-900/60 border-y border-slate-800/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((item, idx) => (
            <div key={idx} className="p-5 sm:p-6 rounded-2xl bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 transition flex flex-col justify-between group">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 group-hover:scale-110 transition">{item.icon}</div>
                <Star className="w-4 h-4 text-amber-400 fill-amber-400 opacity-60 group-hover:opacity-100 transition" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{item.value}</div>
                <div className="text-sm font-bold text-sky-400 mt-0.5">{item.label}</div>
                <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Single Hospital Highlight */}
        <div className="mt-8 sm:mt-12 pt-8 sm:pt-10 border-t border-slate-800/80">
          <div className="text-center mb-6">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hospital Affiliation &amp; Surgical Center</span>
            <h3 className="text-lg sm:text-xl font-bold text-white mt-1">Fortis Healthcare, Okhla Road, New Delhi</h3>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-sky-500/10 to-sky-600/10 border border-sky-500/30 flex items-start gap-4 shadow-xl">
              <div className="p-3 rounded-xl bg-slate-900 text-white shrink-0 shadow-md"><Building2 className="w-6 h-6" /></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h4 className="text-lg font-bold text-white">Fortis Escorts — Okhla Road</h4>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-900/80 text-white font-semibold uppercase tracking-wider border border-white/10">Tertiary Care</span>
                </div>
                <div className="text-sm font-semibold text-sky-300 mt-1">Consultant Orthopaedic &amp; Joint Replacement Surgeon</div>
                <div className="text-xs text-slate-300 mt-1 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 shrink-0" />Escorts Heart Institute, Okhla Road, New Delhi 110025</div>
                <div className="text-xs text-emerald-400 mt-1 font-medium">OPD: Mon, Wed, Fri — 10:00 AM to 02:00 PM</div>
                <div className="mt-4 flex items-center gap-3">
                  <Link href="/book" className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs shadow-lg transition flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /><span>Book Appointment</span></Link>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/30 font-bold text-xs transition flex items-center gap-1.5"><MessageCircle className="w-3.5 h-3.5" /><span>WhatsApp</span></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
