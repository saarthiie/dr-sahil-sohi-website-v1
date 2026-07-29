"use client";

import React from "react";
import { GMB_BOOK_LINK, WHATSAPP_LINK, WHATSAPP_NUMBER, EMERGENCY_PHONE } from "@/db/seed-data";
import { SocialLinks } from "@/components/social/SocialLinks";
import { openExternalUrl } from "@/utils/openExternalUrl";
import { Calendar, MessageCircle, PhoneCall, MapPin, Clock, ExternalLink, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function BookAppointmentPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      {/* Banner */}
      <section className="pt-12 pb-16 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-500/20">
              <Calendar className="w-4 h-4" />
              Priority OPD Reservation
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Book Consultation with <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">Dr. Sahil Sohi</span>
            </h1>
            <p className="mt-4 text-lg text-slate-300 leading-relaxed font-normal">
              Reserve your in-person OPD slot at Fortis Healthcare, Okhla Road, or reach Dr. Sohi&apos;s team instantly on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Primary Book via GMB & WhatsApp */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-gradient-to-br from-sky-600 via-sky-700 to-emerald-600 p-8 sm:p-10 rounded-3xl text-white shadow-2xl space-y-6 text-center">
                <ShieldCheck className="w-16 h-16 mx-auto text-white/80" />
                <h2 className="text-2xl sm:text-3xl font-extrabold">Reserve Your Appointment</h2>
                <p className="text-sky-100 max-w-lg mx-auto">
                  Click below to book your consultation directly through Dr. Sahil Sohi&apos;s Google Business Profile. You can also message us on WhatsApp with your X-ray / MRI reports for a quick second opinion.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={GMB_BOOK_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => openExternalUrl(GMB_BOOK_LINK, e)}
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-slate-950 font-extrabold text-base shadow-lg hover:bg-sky-50 transition flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <Calendar className="w-5 h-5 text-sky-600" />
                    <span>Book Appointment via Google ↗</span>
                  </a>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-base shadow-lg transition flex items-center justify-center gap-2.5"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>WhatsApp Dr. Sohi&apos;s Team</span>
                  </a>
                </div>

                <div className="text-[11px] text-sky-100/90 bg-black/20 p-3 rounded-xl max-w-md mx-auto text-left leading-relaxed">
                  <strong className="text-white block mb-0.5">💡 Note on External Links:</strong>
                  Clicking &quot;Book Appointment via Google&quot; opens Dr. Sahil Sohi&apos;s official Google Business Profile in a new browser tab. Note: If you are testing inside an embedded iframe preview, browsers block external Google sites from rendering inside an iframe (<code>ERR_BLOCKED_BY_RESPONSE</code>). In any regular browser tab, it opens directly.
                </div>
              </div>

              {/* How to Book Instructions */}
              <div className="bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
                <h3 className="text-lg font-bold text-white">How to Book Your Consultation</h3>
                <div className="space-y-3 text-sm text-slate-300">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-sky-500/20 text-sky-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">1</span>
                    <p><strong className="text-white">Click &quot;Book Appointment via Google&quot;</strong> — this opens Dr. Sohi&apos;s Google Business Profile where you can book directly, view ratings, and get directions.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>
                    <p><strong className="text-white">Or WhatsApp your reports</strong> — send your X-ray, MRI, or CT scan images directly on WhatsApp for a free preliminary review by Dr. Sohi&apos;s surgical team.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>
                    <p><strong className="text-white">Walk-in is also welcome</strong> — visit during OPD hours at Fortis Healthcare, Okhla Road (Mon, Wed, Fri 10 AM - 2 PM). Bring all previous medical records and imaging reports.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: OPD Roster + Social Media */}
            <div className="lg:col-span-5 space-y-6">
              {/* OPD Card */}
              <div className="bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-widest">
                  <Clock className="w-4 h-4" />
                  OPD Clinical Roster
                </div>
                <h3 className="text-xl font-bold text-white">Fortis Escorts — Okhla Road</h3>
                <p className="text-xs text-slate-400 flex items-start gap-1.5 leading-relaxed">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  Escorts Heart Institute &amp; Research Centre, Okhla Road, New Delhi 110025
                </p>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-400">OPD Days:</span><strong className="text-sky-300 font-bold">Mon, Wed, Fri</strong></div>
                  <div className="flex justify-between"><span className="text-slate-400">Timings:</span><strong className="text-white font-mono">10:00 AM - 02:00 PM</strong></div>
                </div>
                <a
                  href={GMB_BOOK_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => openExternalUrl(GMB_BOOK_LINK, e)}
                  className="block w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm shadow-lg transition text-center cursor-pointer"
                >
                  Reserve via Google ↗
                </a>
              </div>

              {/* Emergency Banner & Social Media */}
              <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 p-6 sm:p-8 rounded-3xl text-white shadow-xl space-y-4">
                <div className="text-xs font-bold text-emerald-200 uppercase tracking-widest">Instant Clinical Response</div>
                <h3 className="text-2xl font-extrabold text-white">Emergency Hotline &amp; WhatsApp</h3>
                <p className="text-sm text-emerald-100 leading-relaxed">
                  For severe sports injuries, fracture trauma, or insurance pre-authorization, contact us immediately.
                </p>
                <div className="space-y-2.5 pt-2">
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full py-3.5 px-4 rounded-xl bg-white text-slate-950 font-extrabold text-sm hover:bg-emerald-50 transition flex items-center justify-center gap-2 shadow-lg">
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>WhatsApp: {WHATSAPP_NUMBER}</span>
                  </a>
                  <a href={EMERGENCY_PHONE} className="w-full py-3.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm border border-slate-700 transition flex items-center justify-center gap-2">
                    <PhoneCall className="w-4 h-4 text-emerald-400" />
                    <span>Call: {WHATSAPP_NUMBER}</span>
                  </a>
                </div>

                {/* Social Media */}
                <div className="pt-3 border-t border-emerald-500/40 mt-3">
                  <div className="text-[11px] font-bold text-emerald-200 uppercase tracking-widest mb-2">Connect with Dr. Sohi</div>
                  <SocialLinks variant="row" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
