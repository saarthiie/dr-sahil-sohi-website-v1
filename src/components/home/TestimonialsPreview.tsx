"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Star, Quote, CheckCircle2, ArrowRight, Activity, Users } from "lucide-react";
import { initialTestimonials } from "@/db/seed-data";

export const TestimonialsPreview: React.FC = () => {
  const [reviews, setReviews] = useState<any[]>(initialTestimonials.slice(0, 3));

  useEffect(() => {
    fetch("/api/testimonials")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && data.data && data.data.length > 0) {
          setReviews(data.data.slice(0, 3));
        }
      })
      .catch((err) => {
        console.error("Failed to fetch reviews, using fallback:", err);
      });
  }, []);

  return (
    <section className="py-16 sm:py-24 bg-slate-950 text-white relative overflow-hidden border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3 border border-amber-500/20">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              Verified Patient Transformations
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Life-Changing <span className="text-sky-400">Recovery Stories</span>
            </h2>
            <p className="mt-2 text-base text-slate-300 leading-relaxed">
              Read how Dr. Sahil Sohi&apos;s US-fellowship trained surgical precision and rapid rehabilitation protocols helped our patients return to pain-free mobility and competitive sports.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="text-2xl font-extrabold text-amber-400">4.9 / 5.0</div>
              <div className="text-xs text-slate-400">Based on 248+ Verified Reviews</div>
            </div>
            <Link
              href="/testimonials"
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-bold text-sm transition flex items-center gap-2 group"
            >
              <span>View All Reviews</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition text-sky-400" />
            </Link>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-900/80 p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between shadow-xl relative group"
            >
              <Quote className="w-10 h-10 text-sky-500/20 absolute top-6 right-6 pointer-events-none group-hover:text-sky-500/30 transition" />

              <div className="space-y-4">
                {/* Star Rating */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < (item.rating || 5) ? "text-amber-400 fill-amber-400" : "text-slate-700"
                      }`}
                    />
                  ))}
                  <span className="text-xs font-bold text-amber-400 ml-1.5">5.0</span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug">&quot;{item.title}&quot;</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-4">&quot;{item.review}&quot;</p>

                {/* Before vs After Badge */}
                {item.beforeAfterSummary && (
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 text-xs space-y-1">
                    <div className="text-sky-400 font-bold flex items-center gap-1 text-[11px] uppercase tracking-wider">
                      <Activity className="w-3.5 h-3.5 text-emerald-400" />
                      Recovery Outcome
                    </div>
                    <div className="text-slate-300 line-clamp-2">{item.beforeAfterSummary}</div>
                  </div>
                )}
              </div>

              {/* Patient Info Footer */}
              <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-sm flex items-center gap-1.5">
                    <span>{item.patientName}</span>
                    {item.isVerified && (
                      <span title="Verified Patient">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {item.procedure} • {item.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
