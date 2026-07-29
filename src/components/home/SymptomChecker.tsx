"use client";

import React, { useState } from "react";
import Link from "next/link";

import { Activity, ArrowRight, ShieldAlert, CheckCircle, HelpCircle, Calendar, Sparkles } from "lucide-react";

type BodyPart = "knee" | "hip" | "spine" | "shoulder" | "trauma";

interface SymptomData {
  id: BodyPart;
  name: string;
  icon: string;
  symptoms: string[];
  possibleConditions: string[];
  recommendedTreatment: string;
  procedureName: string;
  linkHref: string;
}

const SYMPTOM_DATA: Record<BodyPart, SymptomData> = {
  knee: {
    id: "knee",
    name: "Knee Joint",
    icon: "🦵",
    symptoms: [
      "Severe pain or stiffness when climbing stairs or standing up from a chair",
      "Grinding or popping sound (crepitus) during knee movement",
      "Swelling, warmth, or feeling of instability/buckling during walking",
      "Inability to straighten or fully bend the knee without sharp discomfort",
    ],
    possibleConditions: [
      "Stage 3 or 4 Knee Osteoarthritis (Cartilage wear)",
      "ACL / PCL Ligament Tear (Sports or twist injury)",
      "Meniscus Cartilage Tear",
      "Rheumatoid Arthritis / Post-traumatic Joint Damage",
    ],
    recommendedTreatment:
      "AI-Guided Robotic Knee Replacement (TKA / UKA) for osteoarthritis, or Keyhole Arthroscopic Ligament Repair for sports injuries.",
    procedureName: "Robotic Knee Replacement (TKA / UKA)",
    linkHref: "/specialties#robotic-knee",
  },
  hip: {
    id: "hip",
    name: "Hip Joint & Pelvis",
    icon: "🦴",
    symptoms: [
      "Deep ache or sharp pain in the groin, outer thigh, or buttocks",
      "Pain that worsens with bearing weight or walking short distances",
      "Stiffness when tying shoes or getting in/out of a car",
      "Radiating pain after COVID recovery or high steroid usage",
    ],
    possibleConditions: [
      "Avascular Necrosis (AVN) of Femoral Head",
      "Hip Osteoarthritis / Femoroacetabular Impingement",
      "Hip Bursitis or Labral Tear",
    ],
    recommendedTreatment:
      "Minimally Invasive Total or Bipolar Hip Replacement using durable ceramic-on-titanium implants for lifetime mobility.",
    procedureName: "Total Hip Replacement / Arthroplasty",
    linkHref: "/specialties#hip-replacement",
  },
  spine: {
    id: "spine",
    name: "Lumbar & Cervical Spine",
    icon: "🧬",
    symptoms: [
      "Sharp electric shock or shooting pain down the back of the leg (Sciatica)",
      "Numbness, tingling, or weakness in foot, toes, or fingers",
      "Severe lower back spasm that prevents standing erect",
      "Pain radiating to the shoulder blade or arm when turning neck",
    ],
    possibleConditions: [
      "Lumbar Slip Disc / Herniated Nucleus Pulposus (HNP)",
      "Spinal Stenosis / Lumbar Canal Narrowing",
      "Spondylolisthesis (Vertebra slipping forward)",
    ],
    recommendedTreatment:
      "Micro-Tubular Minimally Invasive Decompression & Stabilization. No muscle cutting, same-day walking, 100% nerve relief.",
    procedureName: "Minimally Invasive Spine Surgery",
    linkHref: "/specialties#spine-surgery",
  },
  shoulder: {
    id: "shoulder",
    name: "Shoulder & Sports",
    icon: "🥎",
    symptoms: [
      "Pain when lifting arm overhead or reaching behind the back",
      "Recurrent shoulder popping out of socket during sports or swimming",
      "Night pain that wakes you up when lying on the affected side",
      "Shoulder weakness or catching sensation",
    ],
    possibleConditions: [
      "Rotator Cuff Tendon Tear",
      "Recurrent Shoulder Dislocation / Bankart Lesion",
      "Shoulder Impingement / Frozen Shoulder",
    ],
    recommendedTreatment:
      "4mm Keyhole Arthroscopic Rotator Cuff & Bankart Repair with high-strength biocomposite anchors and rapid physical rehabilitation.",
    procedureName: "Arthroscopy & Sports Injury Repair",
    linkHref: "/specialties#arthroscopy",
  },
  trauma: {
    id: "trauma",
    name: "Fractures & Trauma",
    icon: "🚨",
    symptoms: [
      "Visible bone deformity, swelling, or bruising after a fall or accident",
      "Inability to put any weight on leg, ankle, or arm",
      "Old fracture that hasn't healed properly (Non-union or Malunion)",
      "Chronic pain and limb shortening after previous accident surgery",
    ],
    possibleConditions: [
      "Complex Intra-articular Fractures (Femur, Tibia, Humerus)",
      "Malunion / Non-union Bone Fractures",
      "Peri-prosthetic Fractures around old implants",
    ],
    recommendedTreatment:
      "Modern locked plating, intramedullary titanium nailing, and 3D anatomical corrective osteotomy for rapid bone consolidation.",
    procedureName: "Trauma & Complex Fracture Care",
    linkHref: "/specialties#trauma",
  },
};

export const SymptomChecker: React.FC = () => {
  const [selectedPart, setSelectedPart] = useState<BodyPart>("knee");
  const data = SYMPTOM_DATA[selectedPart];

  const partsList = [
    { id: "knee" as BodyPart, label: "Knee Joint", icon: "🦵" },
    { id: "hip" as BodyPart, label: "Hip & Pelvis", icon: "🦴" },
    { id: "spine" as BodyPart, label: "Back & Spine", icon: "🧬" },
    { id: "shoulder" as BodyPart, label: "Shoulder & Sports", icon: "🥎" },
    { id: "trauma" as BodyPart, label: "Trauma / Fracture", icon: "🚨" },
  ];

  return (
    <section className="py-16 sm:py-24 bg-slate-950 relative overflow-hidden text-white border-t border-slate-800">
      {/* Ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-500/20">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            Interactive Diagnostic Assistant
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Where Does It Hurt? <span className="text-sky-400">Find Your Treatment</span>
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Select your affected joint or pain area below. Review common clinical symptoms and understand how Dr. Sahil Sohi&apos;s US-fellowship protocols provide permanent, minimally invasive relief.
          </p>
        </div>

        {/* Body Part Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10">
          {partsList.map((item) => {
            const isSelected = selectedPart === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedPart(item.id)}
                className={`px-4 sm:px-6 py-3 rounded-2xl font-bold text-sm sm:text-base transition-all flex items-center gap-2 shadow-lg ${
                  isSelected
                    ? "bg-gradient-to-r from-sky-500 to-emerald-500 text-white shadow-sky-500/25 scale-105 ring-2 ring-white/20"
                    : "bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Diagnostic Card */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Col: Symptoms & Likely Conditions (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-4xl p-3 bg-slate-950 rounded-2xl border border-slate-800">{data.icon}</span>
              <div>
                <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">Selected Joint Focus</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{data.name} Care & Solutions</h3>
              </div>
            </div>

            {/* Symptoms List */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                Common Symptoms Experienced by Patients:
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {data.symptoms.map((s, idx) => (
                  <li key={idx} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs sm:text-sm text-slate-300 flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Possible Conditions */}
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-sky-400" />
                Likely Clinical Diagnosis:
              </h4>
              <div className="flex flex-wrap gap-2">
                {data.possibleConditions.map((cond, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-sky-500/10 text-sky-300 border border-sky-500/20 text-xs sm:text-sm font-semibold"
                  >
                    • {cond}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Col: Dr. Sohi's Recommended Treatment & CTA (5 Cols) */}
          <div className="lg:col-span-5 bg-slate-950 p-6 sm:p-8 rounded-2xl border border-emerald-500/30 shadow-xl space-y-6 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Dr. Sahil Sohi&apos;s Recommended Care
            </div>

            <div>
              <h4 className="text-lg sm:text-xl font-extrabold text-white mb-2">{data.procedureName}</h4>
              <p className="text-sm text-slate-300 leading-relaxed">{data.recommendedTreatment}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>Protocol:</span>
                <strong className="text-white">US Fellowship Rapid Pathway</strong>
              </div>
              <div className="flex justify-between">
                <span>Expected Recovery:</span>
                <strong className="text-emerald-400">Walking within 24 hours</strong>
              </div>
              <div className="flex justify-between">
                <span>Insurance Coverage:</span>
                <strong className="text-sky-400">100% Cashless TPA Accepted</strong>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <Link
                href="/book"
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white font-bold text-sm shadow-lg shadow-sky-500/25 transition flex items-center justify-center gap-2 group"
              >
                <Calendar className="w-4 h-4 group-hover:rotate-12 transition" />
                <span>Book Priority Consultation For {data.name}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </Link>

              <Link
                href={data.linkHref}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-semibold text-xs transition flex items-center justify-center gap-1.5 border border-slate-800"
              >
                <span>Read Full 3D Procedure Guide</span>
                <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
