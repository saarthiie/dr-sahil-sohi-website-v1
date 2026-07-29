import type { Metadata } from "next";
import React from "react";
import { SpecialtyCard } from "@/components/specialties/SpecialtyCard";
import { Activity } from "lucide-react";

export const metadata: Metadata = {
  title: "Specialties & 3D Interactive Procedures | Dr. Sahil Sohi Delhi NCR",
  description:
    "Explore Dr. Sahil Sohi's orthopedic specialties: Robotic Knee Replacement (TKA/UKA), Ceramic Hip Replacement, Keyhole Arthroscopy, Spine Surgery, and Trauma Care.",
};

export default function SpecialtiesPage() {
  const specialties = [
    {
      id: "robotic-knee",
      title: "Robotic Knee Replacement Surgery (TKA & UKA)",
      subtitle: "AI-Guided Partial & Total Knee Arthroplasty",
      seoKeywords: [
        "Best Robotic Knee Replacement Surgeon Delhi",
        "Partial Knee Replacement",
        "Total Knee Arthroplasty",
      ],
      icon: "🦵",
      content:
        "Advanced AI-guided robotic knee replacement ensures pin-point implant placement accuracy, minimal blood loss, minimal soft tissue damage, and faster post-operative walking rehabilitation. Utilizing 3D CT preoperative modeling, Dr. Sahil Sohi maps your exact knee anatomy before making any cuts. During surgery, the robotic arm acts as a sub-millimeter precision guard, guaranteeing perfect ligament balancing and zero postoperative limp.",
      recoveryTime: "Within 6 to 24 Hours Post-op",
      hospitalStay: "2 to 3 Days Standard",
      anesthesia: "Regional Nerve Block (Painless)",
      benefits: [
        "Sub-millimeter (0.5 mm) implant placement accuracy",
        "Sub-vastus muscle-sparing incision (No quadriceps cutting)",
        "50% less post-operative pain and rapid stair climbing",
        "High-crosslinked polyethylene lasting 25-30+ years",
      ],
      faqs: [
        {
          q: "What is the difference between Total (TKA) and Partial (UKA) Knee Replacement?",
          a: "In Total Knee Replacement, all three compartments of the knee are resurfaced. In Partial (Unicompartmental) Knee Replacement, only the damaged inner or outer compartment is replaced while preserving your healthy ligaments (ACL/PCL) and natural bone. Partial knee replacement feels more like a 'normal' natural knee and has a rapid 2-week recovery.",
        },
        {
          q: "Is robotic knee replacement safer than traditional manual surgery?",
          a: "Yes. By eliminating manual visual estimation errors, the robotic arm prevents accidental cuts to surrounding nerves, vessels, and healthy bone. This dramatically reduces bleeding and infection risks.",
        },
      ],
    },
    {
      id: "hip-replacement",
      title: "Hip Replacement & Arthroplasty",
      subtitle: "Minimally Invasive Ceramic-on-Titanium Joint Reconstruction",
      seoKeywords: [
        "Hip Replacement Surgeon Delhi",
        "Total Hip Arthroplasty",
        "Avascular Necrosis Treatment",
      ],
      icon: "🦴",
      content:
        "Expert execution of primary and revision hip replacements utilizing durable ceramic and titanium implants for long-term joint function and freedom from pain. For younger patients suffering from post-COVID Avascular Necrosis (AVN) or severe hip arthritis, Dr. Sohi employs minimally invasive tissue-sparing approaches that preserve key pelvic stabilizers, enabling full hip rotation without the fear of dislocation.",
      recoveryTime: "Standing & Walking on Day 1",
      hospitalStay: "2 to 3 Days",
      anesthesia: "Spinal / Epidural Block",
      benefits: [
        "Biolox Delta ceramic head on titanium socket for ultra-low wear",
        "Minimally invasive 3-4 inch incision with no muscle detaching",
        "Virtually zero dislocation risk (< 0.5%) with larger femoral heads",
        "Permanent cure for Stage 3 & 4 Avascular Necrosis (AVN)",
      ],
      faqs: [
        {
          q: "Can Avascular Necrosis (AVN) be treated without hip replacement?",
          a: "If diagnosed early in Stage 1 or 2, Dr. Sohi performs joint-preserving Core Decompression with Bone Marrow Aspirate Concentrate (BMAC) stem cell therapy to restore blood flow. In advanced Stage 3 or 4 where the femoral head has collapsed, Ceramic Total Hip Replacement is the only permanent, pain-free cure.",
        },
        {
          q: "How long will a modern ceramic hip replacement last?",
          a: "Today's ceramic-on-titanium hip implants are exceptionally resistant to friction and wear. In most patients, they last upwards of 25 to 30 years without requiring revision.",
        },
      ],
    },
    {
      id: "arthroscopy",
      title: "Arthroscopy & Sports Injuries",
      subtitle: "4mm Keyhole ACL, Meniscus & Rotator Cuff Anatomical Repair",
      seoKeywords: [
        "ACL Tear Surgery Delhi",
        "Meniscus Repair",
        "Shoulder Arthroscopy Surgeon",
        "Keyhole Joint Surgery",
      ],
      icon: "🥎",
      content:
        "Keyhole arthroscopic interventions for ACL/PCL reconstruction, meniscus repair, shoulder rotator cuff repair, and recurrent dislocation stabilization designed to get athletes safely back into the game. Utilizing a tiny 4mm fiber-optic high-definition camera and specialized micro-instruments, Dr. Sohi repairs torn ligaments and cartilage without cutting open the joint.",
      recoveryTime: "Same-Day Discharge / Walk with Brace",
      hospitalStay: "Day-Care / 24 Hours",
      anesthesia: "Regional / General Anesthesia",
      benefits: [
        "Buttonhole (4mm) incisions with zero cosmetic scarring",
        "Internal Brace fiber-tape augmentation for accelerated rehabilitation",
        "Anatomical single/double bundle ACL reconstruction",
        "Return to competitive jogging and sports within 4 to 6 months",
      ],
      faqs: [
        {
          q: "What is an Internal Brace ACL Reconstruction?",
          a: "Internal Brace is an advanced sports medicine technique where the reconstructed tendon graft is reinforced with ultra-strong polyethylene fiber-tape and biocomposite anchors. This acts like a seatbelt for the new ACL, preventing early re-tears during rehabilitation.",
        },
        {
          q: "Can a torn meniscus be repaired or must it be removed?",
          a: "Dr. Sahil Sohi is a strong advocate for Meniscus Preservation. Whenever the tear occurs in the blood-rich zone, he sutures the cartilage together using all-inside arthroscopic anchors rather than trimming it away, protecting the knee from early arthritis.",
        },
      ],
    },
    {
      id: "trauma",
      title: "Trauma & Complex Fracture Care",
      subtitle: "High-Velocity Accident Stabilization & Limb Reconstruction",
      seoKeywords: [
        "Trauma Orthopedic Surgeon",
        "Complex Fracture Reconstruction Delhi NCR",
      ],
      icon: "🚨",
      content:
        "High-velocity trauma stabilization, malunion/nonunion fracture corrections, and advanced internal fixation using modern locked plating and intramedullary nailing systems. When accidents or sports trauma cause complex shattered bones, Dr. Sohi combines 3D fluoroscopic imaging with biomechanical fixation to restore limb length, anatomical alignment, and immediate weight-bearing capacity.",
      recoveryTime: "Varies by Fracture (Immediate mobilization)",
      hospitalStay: "3 to 5 Days (Depending on trauma severity)",
      anesthesia: "Regional / General Anesthesia",
      benefits: [
        "Anatomical reduction of intra-articular joint fractures",
        "Minimally invasive titanium locking plates and intramedullary nails",
        "Specialized corrective osteotomy for old misaligned bones (Malunion)",
        "24/7 emergency surgical readiness across Fortis Healthcare",
      ],
      faqs: [
        {
          q: "What is a Non-union fracture and how is it treated?",
          a: "A non-union occurs when a broken bone fails to heal after several months due to poor blood supply or unstable fixation. Dr. Sohi treats non-unions by removing scar tissue, applying fresh bone grafts (or BMAC stem cells), and stabilizing the bone with high-strength locking plates or titanium rods.",
        },
      ],
    },
    {
      id: "spine-surgery",
      title: "Spine Surgery & Joint Preservation",
      subtitle: "Micro-Tubular Lumbar Decompression & Sciatica Care",
      seoKeywords: [
        "Minimally Invasive Spine Surgeon",
        "Slip Disc Surgery",
        "Spondylolisthesis Treatment",
      ],
      icon: "🧬",
      content:
        "Evidence-based management of lumbar slip disc, cervical radiculopathy, spinal stenosis, and joint-preserving osteotomies to defer or prevent premature joint wear. Dr. Sohi specializes in Micro-Tubular Decompression, where a tiny tubular retractor gently dilates muscle fibers instead of stripping them off the spine. This allows pin-point removal of herniated disc fragments pressing on sciatic nerves with immediate pain relief.",
      recoveryTime: "Walking the Same Evening of Surgery",
      hospitalStay: "24 Hours / 2 Days",
      anesthesia: "General / Spinal Anesthesia",
      benefits: [
        "Micro-tubular retractor preserves spinal muscles and core strength",
        "Instant 100% relief from radiating sciatica nerve leg pain",
        "Minimal blood loss (< 30 ml) and zero need for blood transfusion",
        "Rapid return to desk work and driving within 10 to 14 days",
      ],
      faqs: [
        {
          q: "Will spine surgery leave me bedridden for months?",
          a: "Absolutely not! That is a myth from old open spine surgery. With Dr. Sohi's minimally invasive micro-tubular techniques, patients stand and walk within hours of surgery and are usually discharged the very next morning.",
        },
        {
          q: "What is High Tibial Osteotomy (HTO) for joint preservation?",
          a: "HTO is a joint-preserving procedure for younger patients with bow-legged early knee arthritis. By realigning the shin bone slightly, pressure is shifted away from the worn cartilage onto the healthy side, relieving pain and delaying knee replacement by 10 to 15 years.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      {/* Top Banner */}
      <section className="pt-12 pb-16 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-500/20">
              <Activity className="w-4 h-4" />
              US Fellowship Clinical Procedures
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Specialties &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">3D Interactive Care</span>
            </h1>
            <p className="mt-4 text-lg text-slate-300 leading-relaxed font-normal">
              Explore Dr. Sahil Sohi&apos;s 5 core surgical specialties. Each procedure is executed using American fellowship protocols, robotic AI assistance, and minimally invasive muscle preservation.
            </p>
          </div>
        </div>
      </section>

      {/* Specialties Cards List */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
          {specialties.map((sp) => (
            <SpecialtyCard key={sp.id} {...sp} />
          ))}
        </div>
      </section>
    </div>
  );
}
