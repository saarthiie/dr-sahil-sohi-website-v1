"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Clock, MapPin, Phone, ExternalLink, Calendar } from "lucide-react";
import { initialOpdSchedules } from "@/db/seed-data";

export const OpdScheduleCard: React.FC = () => {
  const [schedule] = useState<any>(initialOpdSchedules[0]);

  return (
    <section className="py-16 sm:py-24 bg-slate-900 text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-500/20">
              <Clock className="w-3.5 h-3.5 animate-pulse" />
              Hospital OPD Schedule
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Where to Consult <span className="text-emerald-400">Dr. Sahil Sohi</span>
            </h2>
            <p className="mt-2 text-base text-slate-300 leading-relaxed">
              Dr. Sohi conducts specialist OPDs at Fortis Healthcare, Okhla Road, New Delhi. Select your preferred time slot for priority reservation.
            </p>
          </div>
          <Link href="/book" className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition flex items-center gap-2 shrink-0">
            <Calendar className="w-4 h-4" />
            <span>Book Appointment Slot</span>
          </Link>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-sky-500/50 transition-all flex flex-col sm:flex-row gap-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-bl-full pointer-events-none" />
            <div className="flex-1 space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Active OPD Clinic
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">{schedule.hospitalName}</h3>
              <p className="text-xs text-slate-400 flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{schedule.address}</span>
              </p>
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-400 font-medium">OPD Days:</span>
                  <strong className="text-sky-300 font-bold">{schedule.days}</strong>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-400 font-medium">Timings:</span>
                  <strong className="text-white font-mono">{schedule.timings}</strong>
                </div>
              </div>
            </div>
            <div className="shrink-0 flex flex-row sm:flex-col items-center justify-between sm:justify-end gap-3 pt-4 sm:pt-0 border-t sm:border-t-0 sm:border-l border-slate-800/80 sm:pl-6">
              <a href={`tel:${schedule.phone}`} className="flex items-center gap-1.5 text-white hover:text-emerald-400 font-semibold transition text-sm">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>{schedule.phone}</span>
              </a>
              {schedule.googleMapsUrl && (
                <a href={schedule.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sky-400 hover:text-sky-300 transition text-xs font-semibold">
                  <span>Get Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              <Link href="/book" className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs shadow-lg transition flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>Book OPD Slot</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
