"use client";

import React, { useState, useEffect } from "react";
import { Star, Quote, CheckCircle2, Activity, MessageSquare, Plus, Loader2, AlertCircle } from "lucide-react";
import { initialTestimonials } from "@/db/seed-data";

export default function TestimonialsPage() {
  const [reviews, setReviews] = useState<any[]>(initialTestimonials);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // New review form state
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [location, setLocation] = useState("");
  const [procedure, setProcedure] = useState("Robotic Total Knee Arthroplasty");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [review, setReviewText] = useState("");
  const [recoveryTime, setRecoveryTime] = useState("");
  const [beforeAfterSummary, setBeforeAfterSummary] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/testimonials")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && data.data && data.data.length > 0) {
          setReviews(data.data);
        }
      })
      .catch((err) => console.error("Failed to load reviews, using fallback:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!patientName.trim() || !title.trim() || !review.trim()) {
      setError("Please fill in your Name, Review Title, and Recovery Story.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          age: Number(age) || 50,
          location: location || "Delhi NCR",
          procedure,
          rating,
          title,
          review,
          recoveryTime: recoveryTime || "Rapid Recovery",
          beforeAfterSummary,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to submit story");
      }

      setSuccessMsg("Thank you! Your recovery story has been added to our verified patient wall.");
      setReviews([json.data, ...reviews]);
      setTimeout(() => {
        setShowModal(false);
        setSuccessMsg(null);
        // Reset form
        setPatientName("");
        setTitle("");
        setReviewText("");
      }, 2000);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      {/* Banner */}
      <section className="pt-12 pb-16 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3 border border-amber-500/20">
                <Star className="w-4 h-4 fill-amber-400" />
                Verified Patient Transformations
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Patient <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">Reviews &amp; Stories</span>
              </h1>
              <p className="mt-4 text-lg text-slate-300 leading-relaxed font-normal">
                Real feedback from patients who regained their mobility and freedom from pain under Dr. Sahil Sohi&apos;s surgical care.
              </p>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-white font-extrabold text-sm shadow-xl shadow-sky-500/20 transition flex items-center gap-2 shrink-0 group"
            >
              <Plus className="w-5 h-5 group-hover:rotate-90 transition" />
              <span>Share Your Recovery Story</span>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Summary Bar */}
      <section className="py-8 bg-slate-900/60 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="text-4xl font-extrabold text-amber-400">4.9</div>
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <div className="text-xs text-slate-400 font-medium">Based on 248+ Verified Google &amp; Clinic Reviews</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
            <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">⭐ 98% Recommend Dr. Sohi</span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">⚡ 95% Walk within 24 Hours</span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">🏥 100% Cashless TPA Support</span>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex items-center justify-center py-20 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin text-sky-500 mr-3" />
              <span>Loading verified reviews from database...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {reviews.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900/80 p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between shadow-xl relative group"
                >
                  <Quote className="w-10 h-10 text-sky-500/20 absolute top-6 right-6 pointer-events-none group-hover:text-sky-500/30 transition" />

                  <div className="space-y-4">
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
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">&quot;{item.review}&quot;</p>

                    {item.recoveryTime && (
                      <div className="text-xs font-semibold text-sky-400 flex items-center gap-1.5 pt-1">
                        <span>⚡ Recovery Timeline: {item.recoveryTime}</span>
                      </div>
                    )}

                    {item.beforeAfterSummary && (
                      <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 text-xs space-y-1">
                        <div className="text-emerald-400 font-bold flex items-center gap-1 text-[11px] uppercase tracking-wider">
                          <Activity className="w-3.5 h-3.5" />
                          Before vs. After Outcome
                        </div>
                        <div className="text-slate-300 leading-relaxed">{item.beforeAfterSummary}</div>
                      </div>
                    )}
                  </div>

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
                        {item.procedure} {item.location ? `• ${item.location}` : ""}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Share Story Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-xl bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden text-white my-8 p-6 sm:p-8">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-white transition font-bold"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold text-white mb-1">Share Your Recovery Story</h2>
            <p className="text-xs text-slate-400 mb-6">
              Your feedback inspires future patients seeking relief from chronic joint and spine pain.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              {error && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              {successMsg && (
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                  {successMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Patient Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Col. R. S. Singh"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Age</label>
                  <input
                    type="number"
                    placeholder="e.g. 64"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Procedure Undergone</label>
                  <select
                    value={procedure}
                    onChange={(e) => setProcedure(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="Robotic Total Knee Arthroplasty">Robotic Total Knee Arthroplasty (TKA)</option>
                    <option value="Partial Knee Replacement (UKA)">Partial Knee Replacement (UKA)</option>
                    <option value="Total Hip Replacement">Total Hip Replacement (THR)</option>
                    <option value="Arthroscopic ACL & Meniscus Repair">Arthroscopic ACL &amp; Meniscus Repair</option>
                    <option value="Minimally Invasive Spine Surgery">Minimally Invasive Spine Surgery</option>
                    <option value="Shoulder Rotator Cuff Repair">Shoulder Rotator Cuff Repair</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">City / Location</label>
                  <input
                    type="text"
                    placeholder="e.g. New Delhi"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Review Headline *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Walking without pain on Day 1!"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Your Story &amp; Experience *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe your pain before surgery and your recovery journey after consulting Dr. Sohi..."
                  value={review}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Recovery Timeline</label>
                  <input
                    type="text"
                    placeholder="e.g. Walking on Day 1, Sports in 5 Mos"
                    value={recoveryTime}
                    onChange={(e) => setRecoveryTime(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Before vs After Summary</label>
                  <input
                    type="text"
                    placeholder="e.g. Before: Bedridden. After: 3km daily walks"
                    value={beforeAfterSummary}
                    onChange={(e) => setBeforeAfterSummary(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-bold shadow-lg flex items-center gap-2"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Submit Story</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
