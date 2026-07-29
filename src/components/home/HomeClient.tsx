"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Hero3DCanvas, JointMode } from "@/components/3d/Hero3DCanvas";
import { MedicalExplainer3D } from "@/components/3d/MedicalExplainer3D";
import { TrustBadges } from "@/components/home/TrustBadges";
import { SymptomChecker } from "@/components/home/SymptomChecker";
import { OpdScheduleCard } from "@/components/home/OpdScheduleCard";
import { TestimonialsPreview } from "@/components/home/TestimonialsPreview";
import { WHATSAPP_LINK } from "@/db/seed-data";
import {
  Calendar,
  ArrowRight,
  Activity,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  Award,
  ChevronRight,
} from "lucide-react";

export const HomeClient: React.FC = () => {
  const [activeHeroMode, setActiveHeroMode] = useState<JointMode>("knee");

  const specialtiesList = [
    { title: "Robotic Knee Replacement (TKA & UKA)", desc: "AI-guided partial and total knee resurfacing for sub-millimeter precision, minimal blood loss, and walking within 24 hours.", icon: "🦵", href: "/specialties#robotic-knee", tag: "Most Requested" },
    { title: "Total & Bipolar Hip Arthroplasty", desc: "Minimally invasive ceramic-on-titanium hip replacements and Avascular Necrosis (AVN) joint preservation protocols.", icon: "🦴", href: "/specialties#hip-replacement", tag: "Lifetime Durability" },
    { title: "Arthroscopy & Sports Injury Repair", desc: "4mm keyhole ligament reconstructions for ACL/PCL tears, meniscus repair, and shoulder rotator cuff stabilization.", icon: "🥎", href: "/specialties#arthroscopy", tag: "Keyhole Care" },
    { title: "Minimally Invasive Spine Surgery", desc: "Micro-tubular decompression for lumbar slip disc, cervical radiculopathy, and spinal stenosis without muscle cutting.", icon: "🧬", href: "/specialties#spine-surgery", tag: "Same-Day Relief" },
    { title: "Trauma & Complex Fracture Reconstruction", desc: "High-velocity accident stabilization, non-union corrections, and modern internal fixation using locked titanium plating.", icon: "🚨", href: "/specialties#trauma", tag: "24/7 Trauma Care" },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-8 pb-16 sm:pt-12 sm:pb-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-sky-500/15 via-emerald-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 sm:space-y-8">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-sky-500/30 text-sky-400 text-xs sm:text-sm font-bold shadow-xl">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Fellowship Trained — University of Missouri, USA</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                Advanced Orthopaedic, Robotic Joint Replacement &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-300 to-emerald-400">Sports Medicine Specialist</span> in Delhi NCR
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Restoring Mobility, Eliminating Pain. Expert Surgical &amp; Minimally Invasive Care by <strong className="text-white">Dr. Sahil Sohi</strong> at Fortis Healthcare, Okhla Road, New Delhi.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <Link href="/book" className="cta-btn py-3.5 px-6 rounded-2xl bg-gradient-to-r from-sky-500 via-sky-600 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-white font-extrabold text-base shadow-xl shadow-sky-500/25 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 group">
                  <Calendar className="w-5 h-5 group-hover:rotate-12 transition" />
                  <span>Book Appointment</span>
                </Link>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="py-3.5 px-6 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-white font-bold text-base border border-emerald-500/30 transition flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp Consult</span>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-300">
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /><span>1000+ Joint &amp; Spine Procedures</span></div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /><span>Cashless TPA &amp; CGHS</span></div>
                <div className="flex items-center gap-2 col-span-2 sm:col-span-1"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /><span>Walking within 6-24 Hrs</span></div>
              </div>
            </div>
            <div className="lg:col-span-6 w-full">
              <Hero3DCanvas activeMode={activeHeroMode} onSelectMode={(m) => setActiveHeroMode(m)} />
            </div>
          </div>
        </div>
      </section>

      <TrustBadges />

      {/* 3D Interactive Medical Explainer */}
      <section id="3d-procedures" className="py-16 sm:py-24 bg-slate-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <MedicalExplainer3D />
        </div>
      </section>

      {/* Specialties Grid */}
      <section className="py-16 sm:py-24 bg-slate-900/90 border-t border-slate-800 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-500/20">
                <Award className="w-3.5 h-3.5" />
                Comprehensive Orthopaedic Excellence
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Specialized Surgical &amp; <span className="text-emerald-400">Non-Surgical Care</span></h2>
              <p className="mt-2 text-base text-slate-300 leading-relaxed">Combining US-fellowship clinical protocols with robotic AI guidance to ensure rapid recovery and long-term joint durability.</p>
            </div>
            <Link href="/specialties" className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 transition flex items-center gap-2 shrink-0 group">
              <span>View All Specialties</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition text-sky-400" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {specialtiesList.map((sp, idx) => (
              <div key={idx} className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-sky-500/40 transition-all flex flex-col justify-between shadow-xl relative group">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl p-3 bg-slate-900 rounded-2xl border border-slate-800 group-hover:scale-110 transition">{sp.icon}</span>
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-300 font-bold uppercase tracking-wider border border-sky-500/20">{sp.tag}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition mb-2">{sp.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">{sp.desc}</p>
                </div>
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <Link href={sp.href} className="text-xs font-bold text-sky-400 hover:text-sky-300 transition flex items-center gap-1">
                    <span>Read Procedure Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                  <Link href="/book" className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/30 font-bold text-xs transition">
                    Book Slot
                  </Link>
                </div>
              </div>
            ))}

            {/* WhatsApp Second Opinion Card */}
            <div className="bg-gradient-to-br from-sky-600 via-sky-700 to-emerald-600 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              <div>
                <span className="text-xs font-bold text-sky-200 uppercase tracking-widest">Immediate Priority Desk</span>
                <h3 className="text-2xl font-extrabold text-white mt-1 mb-2">Need a Second Opinion?</h3>
                <p className="text-sm text-sky-100 leading-relaxed">Upload your MRI or X-ray reports via WhatsApp for an instant evaluation by Dr. Sahil Sohi&apos;s surgical team.</p>
              </div>
              <div className="pt-6 mt-6">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full py-3 px-4 rounded-xl bg-white text-slate-950 font-bold text-sm hover:bg-sky-50 transition flex items-center justify-center gap-2 shadow-lg">
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Send Reports on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SymptomChecker />
      <OpdScheduleCard />
      <TestimonialsPreview />

      {/* Sticky CTA Banner */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-sky-900 via-slate-900 to-emerald-950 border-t border-slate-800 text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-bold uppercase tracking-wider border border-white/20">
            <Sparkles className="w-4 h-4 text-amber-300" />
            Take the First Step to Pain-Free Mobility
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">Ready to Consult <span className="text-emerald-400">Dr. Sahil Sohi</span>?</h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">Reserve your appointment slot or reach Dr. Sohi&apos;s team instantly on WhatsApp.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/book" className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-white font-extrabold text-base shadow-2xl shadow-sky-500/30 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5">
              <Calendar className="w-5 h-5" />
              <span>Book Appointment Slot</span>
            </Link>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-white font-bold text-base border border-emerald-500/30 transition flex items-center justify-center gap-2.5">
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp Dr. Sohi&apos;s Team</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
