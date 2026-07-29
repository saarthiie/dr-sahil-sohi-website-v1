import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { GMB_BOOK_LINK, WHATSAPP_LINK } from "@/db/seed-data";
import { SocialLinks } from "@/components/social/SocialLinks";
import { Award, ShieldCheck, CheckCircle2, GraduationCap, Building2, Globe, Heart, ArrowRight, Calendar, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About Dr. Sahil Sohi | Top Orthopaedic & Spine Surgeon in Delhi NCR",
  description:
    "Learn about Dr. Sahil Sohi, US-fellowship trained Orthopaedic Surgeon specializing in Robotic Knee & Hip Replacement, Arthroscopy, Trauma, and Spine Surgery.",
};

export default function AboutPage() {
  const milestones = [
    {
      year: "Clinical Fellowship (USA)",
      title: "Fellowship in Joint Replacement & Arthroscopy",
      institution: "University of Missouri, Columbia, USA",
      desc: "Completed an advanced clinical fellowship focusing on AI-guided robotic knee and hip arthroplasty, complex primary & revision joint replacements, and sports arthroscopy under world-renowned US surgeons.",
      badge: "International Exposure",
    },
    {
      year: "Postgraduate (DNB)",
      title: "DNB in Orthopaedic Surgery",
      institution: "Artemis Hospital, Gurgaon, Delhi NCR",
      desc: "Intensive clinical training in complex fracture trauma management, spine decompression surgery, and primary joint replacement in one of India's premier JCI-accredited tertiary hospitals.",
      badge: "Surgical Excellence",
    },
    {
      year: "Medical Graduate (MBBS)",
      title: "Bachelor of Medicine & Bachelor of Surgery",
      institution: "University College of Medical Sciences (UCMS) & GTB Hospital, Delhi University",
      desc: "Graduated with top academic distinctions and rigorous foundational medical training at one of Delhi University's most prestigious medical institutions.",
      badge: "Top Ranker",
    },
  ];

  const affiliations = [
    {
      name: "Fortis Escorts — Okhla Road",
      role: "Consultant Orthopaedic & Joint Replacement Surgeon",
      locations: "Escorts Heart Institute & Research Centre, Okhla Road, New Delhi 110025",
      desc: "Performing high-volume robotic knee replacement, total hip arthroplasty, complex trauma, arthroscopic sports surgery, and minimally invasive spine surgery with state-of-the-art modular operating suites. OPD: Monday, Wednesday, Friday (10:00 AM - 02:00 PM).",
    },
  ];

  const fellowshipBenefits = [
    {
      title: "Sub-Millimeter Robotic Alignment",
      usProtocol: "AI-guided 3D anatomical mapping ensures 0.5mm implant placement accuracy.",
      traditional: "Manual alignment jigs subject to visual estimation and higher error margins.",
    },
    {
      title: "Soft Tissue & Muscle Preservation",
      usProtocol: "Sub-vastus and minimally invasive incisions avoid cutting the quadriceps tendon.",
      traditional: "Standard long incisions splitting major muscle groups, causing delayed recovery.",
    },
    {
      title: "Post-Operative Walking Protocol",
      usProtocol: "Rapid recovery pathway allows 95% of patients to stand & walk within 6-24 hours.",
      traditional: "Bed rest for 3 to 5 days with higher risks of joint stiffness and blood clots.",
    },
    {
      title: "Implant Lifespan & Wear Resistance",
      usProtocol: "High-crosslinked polyethylene & ceramic-on-titanium implants lasting 25+ years.",
      traditional: "Conventional metal-on-polyethylene implants requiring revision in 10-15 years.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      {/* Top Banner Header */}
      <section className="pt-12 pb-16 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-500/20">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              US Fellowship Trained Surgeon
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">Dr. Sahil Sohi</span>
            </h1>
            <p className="mt-4 text-lg text-slate-300 leading-relaxed font-normal">
              Precision. Innovation. Patient-Centric Orthopaedic Care. Combining American fellowship surgical precision with deep clinical empathy in Delhi NCR.
            </p>
          </div>
        </div>
      </section>

      {/* Biography & Philosophy Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Col: Bio Content (7 Cols) */}
            <div className="lg:col-span-7 space-y-6 text-slate-300 leading-relaxed text-base">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Restoring Mobility Through Evidence-Based Surgical Innovation
              </h2>
              <p>
                <strong className="text-white font-semibold">Dr. Sahil Sohi</strong> is a dynamic, highly accomplished Orthopaedic and Spine Surgeon practicing in Delhi NCR. He specializes in Robotic Joint Replacement (Knee &amp; Hip), Arthroscopic Sports Injury Surgery, Complex Fracture Trauma Management, and Minimally Invasive Spine Procedures.
              </p>
              <p>
                After completing his MBBS from <strong className="text-white">UCMS &amp; GTB Hospital, New Delhi</strong>, and DNB in Orthopaedics from <strong className="text-white">Artemis Hospital, Gurgaon</strong>, Dr. Sohi completed an advanced Clinical Fellowship in Joint Replacement &amp; Arthroscopy at the <strong className="text-sky-400 font-semibold">University of Missouri, Columbia (USA)</strong>.
              </p>
              <p>
                His international exposure brings cutting-edge, evidence-based surgical techniques and rapid recovery protocols to his patients in India. Dr. Sohi believes that every patient deserves a personalized, muscle-sparing approach that minimizes pain and accelerates the return to active, independent living.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <Heart className="w-6 h-6 text-red-400" />
                  <h3 className="text-white font-bold">Patient-First Philosophy</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Prioritizing joint preservation and non-surgical therapies whenever possible before recommending surgical intervention.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <Globe className="w-6 h-6 text-sky-400" />
                  <h3 className="text-white font-bold">Global Benchmarks</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Implementing JCI-level sterile operation theater protocols and American rapid rehabilitation pathways.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Col: Quick Highlights Card (5 Cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6">
              <div className="text-xs font-bold text-sky-400 uppercase tracking-widest flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                Quick Clinical Profile
              </div>

              <div className="space-y-4 text-sm">
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">US Fellowship Trained</div>
                    <div className="text-xs text-slate-400">University of Missouri, Columbia, USA</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Hospital Associations</div>
                    <div className="text-xs text-slate-400">Fortis Healthcare — Okhla Road, New Delhi</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Specialized Expertise</div>
                    <div className="text-xs text-slate-400">Robotic TKA/UKA, Ceramic Hip, Keyhole Arthroscopy &amp; Micro Spine</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <Link
                  href="/book"
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-white font-bold text-sm shadow-lg shadow-sky-500/20 transition flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Consultation with Dr. Sohi</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic & Career Milestones Timeline */}
      <section className="py-16 bg-slate-900/60 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">Educational &amp; Career Backing</span>
            <h2 className="text-3xl font-extrabold text-white mt-1">Rigorous Academic Foundations</h2>
            <p className="mt-2 text-sm text-slate-300">
              Trained at premier institutions across India and the United States.
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-3xl bg-slate-950 border border-slate-800/80 hover:border-sky-500/40 transition flex flex-col md:flex-row gap-6 items-start shadow-xl"
              >
                <div className="md:w-48 shrink-0">
                  <span className="text-xs px-2.5 py-1 rounded-md bg-sky-500/20 text-sky-300 font-bold uppercase tracking-wider border border-sky-500/30">
                    {m.badge}
                  </span>
                  <div className="text-lg font-extrabold text-white mt-3">{m.year}</div>
                </div>
                <div className="flex-1 space-y-2 border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-6">
                  <h3 className="text-xl font-bold text-white">{m.title}</h3>
                  <div className="text-sm font-semibold text-emerald-400">{m.institution}</div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why USA Fellowship Training Matters (Comparison Table) */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Global Standards in Delhi NCR</span>
            <h2 className="text-3xl font-extrabold text-white mt-1">Why US Fellowship Training Makes the Difference</h2>
            <p className="mt-2 text-sm text-slate-300">
              Compare Dr. Sahil Sohi&apos;s American rapid recovery protocol with conventional joint replacement approaches.
            </p>
          </div>

          <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 bg-slate-950 p-4 sm:p-6 border-b border-slate-800 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-400">
              <div className="md:col-span-4 mb-2 md:mb-0">Clinical Parameter</div>
              <div className="md:col-span-4 text-emerald-400 bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20 mb-2 md:mb-0">
                ✨ Dr. Sohi (USA Fellow Protocol)
              </div>
              <div className="md:col-span-4 text-slate-400 p-2">Standard Traditional Surgery</div>
            </div>

            <div className="divide-y divide-slate-800/80">
              {fellowshipBenefits.map((item, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 p-4 sm:p-6 items-center text-xs sm:text-sm">
                  <div className="md:col-span-4 font-bold text-white mb-2 md:mb-0">{item.title}</div>
                  <div className="md:col-span-4 text-emerald-300 font-medium bg-slate-950/60 p-3 rounded-xl border border-emerald-500/20 mb-2 md:mb-0">
                    {item.usProtocol}
                  </div>
                  <div className="md:col-span-4 text-slate-400 p-3">{item.traditional}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hospital Affiliations Showcase */}
      <section className="py-16 bg-slate-900/60 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">Key Hospital Associations</span>
            <h2 className="text-3xl font-extrabold text-white mt-1">Practicing at Delhi NCR&apos;s Most Reputed Medical Hubs</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {affiliations.map((aff, idx) => (
              <div key={idx} className="bg-slate-950 p-8 rounded-3xl border border-slate-800 shadow-xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-sky-500/20 rounded-2xl text-sky-400">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{aff.name}</h3>
                    <div className="text-xs text-emerald-400 font-semibold mt-0.5">{aff.role}</div>
                  </div>
                </div>
                <p className="text-xs text-slate-400 font-medium">{aff.locations}</p>
                <p className="text-sm text-slate-300 leading-relaxed pt-2 border-t border-slate-800/80">{aff.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pt-16 text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Experience World-Class Orthopaedic Care Today</h2>
          <p className="text-sm text-slate-400">
            Schedule an in-person appointment at Fortis Healthcare, Okhla Road, or consult via WhatsApp.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={GMB_BOOK_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-white font-extrabold text-base shadow-xl transition"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Appointment via Google</span>
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-white font-bold text-base border border-emerald-500/30 transition"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp Consult</span>
            </a>
          </div>
          <div className="pt-6 flex flex-col items-center">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Connect with Dr. Sahil Sohi</div>
            <SocialLinks variant="row" className="justify-center" />
          </div>
        </div>
      </section>
    </div>
  );
}
