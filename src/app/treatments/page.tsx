import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { SymptomChecker } from "@/components/home/SymptomChecker";
import { ConditionFAQ, FAQItem } from "@/components/faqs/ConditionFAQ";
import { Activity, ArrowRight, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Conditions & Treatments Guide | Dr. Sahil Sohi Delhi NCR",
  description:
    "Explore orthopedic conditions treated by Dr. Sahil Sohi: Knee Osteoarthritis, ACL/Meniscus tears, Hip AVN, Sciatica slip disc, and complex sports injuries.",
};

interface Condition {
  title: string;
  joint: string;
  symptoms: string;
  pathway: string;
  link: string;
  faqAccent: "sky" | "emerald" | "amber" | "red" | "purple";
  faqs: FAQItem[];
}

export default function TreatmentsPage() {
  const conditions: Condition[] = [
    {
      title: "Stage 3 & 4 Knee Osteoarthritis",
      joint: "Knee Joint",
      symptoms:
        "Severe joint pain when climbing stairs, morning stiffness, knee buckling, and grinding sound (crepitus).",
      pathway:
        "Initial non-surgical care includes viscosupplementation (hyaluronic acid injections) and targeted physiotherapy. For bone-on-bone Stage 4 arthritis, AI-Guided Robotic Knee Replacement (TKA) resurfaces the joint with sub-millimeter accuracy.",
      link: "/specialties#robotic-knee",
      faqAccent: "sky",
      faqs: [
        {
          q: "How long does recovery take after a Robotic Knee Replacement?",
          a: "Most patients stand and walk with a walker within 6 to 24 hours of surgery. You will typically be discharged on Day 2 or 3, climbing stairs comfortably by Week 2, and returning to daily activities like driving and light walking by Week 4. Full functional recovery — including morning walks and prolonged standing — is usually achieved between 8 and 12 weeks.",
        },
        {
          q: "When can I resume normal walking, driving, or light sports?",
          a: "Normal indoor walking begins on Day 1 with support. By Week 4, most patients drive short distances comfortably. Low-impact activities like brisk walking, golf, swimming, cycling, and yoga are safely resumed by 8-12 weeks. High-impact sports such as running and singles tennis are generally discouraged after knee replacement to protect implant longevity.",
        },
        {
          q: "What are the risks or complications of joint replacement surgery?",
          a: "With modern US-fellowship surgical protocols and robotic precision, complications are rare (under 2%). Potential risks include infection (< 1%), blood clots (mitigated by early walking and blood thinners), and stiffness (avoided with dedicated physiotherapy). Dr. Sahil Sohi's rapid recovery pathway dramatically minimizes these risks compared to older manual techniques.",
        },
        {
          q: "How long do modern knee implants last?",
          a: "Today's high-crosslinked polyethylene inserts combined with robotic precision alignment result in implant lifespans of 25 to 30+ years for most patients. This is a significant improvement over older 10-15 year lifespan implants. Younger active patients can also consider Partial Knee Replacement (UKA) which preserves natural bone and ligaments.",
        },
        {
          q: "Is knee replacement painful? What about post-op pain management?",
          a: "Modern joint replacement uses multimodal pain management including regional nerve blocks (adductor canal block), spinal anesthesia, and non-opioid oral medications. Most patients rate their post-operative pain at only 2-3 out of 10 and are comfortably discharged home without needing strong narcotics.",
        },
      ],
    },
    {
      title: "ACL & Meniscus Sports Tears",
      joint: "Sports Medicine",
      symptoms:
        "Loud popping sound during sports, sudden knee swelling, inability to bear weight, and joint instability.",
      pathway:
        "4mm keyhole arthroscopic surgery using Internal Brace fiber-tape augmentation to reconstruct the ACL and suture the meniscus, allowing athletes to return to sports in 4-6 months.",
      link: "/specialties#arthroscopy",
      faqAccent: "emerald",
      faqs: [
        {
          q: "Is ACL surgery always mandatory after a tear?",
          a: "Not always. Sedentary individuals or those over 60 with a partial tear may successfully manage with structured physiotherapy and quadriceps strengthening. However, active young adults, athletes, or anyone with knee instability (buckling/giving way) should undergo arthroscopic ACL reconstruction to prevent secondary meniscus and cartilage damage that leads to early arthritis.",
        },
        {
          q: "What is the typical rehabilitation timeline after ACL surgery?",
          a: "Rehab is phased over roughly 6 months. Weeks 0-2: Swelling control and range-of-motion exercises. Weeks 2-6: Full weight bearing without crutches, cycling begins. Weeks 6-12: Progressive strength training and jogging on treadmill. Months 3-5: Sport-specific drills, agility, and cutting exercises. Month 5-6: Clearance for competitive sports after functional testing.",
        },
        {
          q: "How does minimally invasive arthroscopy actually help?",
          a: "Keyhole arthroscopy uses two or three 4mm buttonhole incisions instead of one large cut. Dr. Sohi inserts a high-definition camera and micro-instruments to repair torn ligaments/cartilage from inside the joint. Benefits include: near-zero blood loss, same-day walking, virtually no scarring, dramatically reduced infection risk, and 60% faster rehabilitation compared to traditional open surgery.",
        },
        {
          q: "Can a torn meniscus be repaired instead of removed?",
          a: "Absolutely — and this is Dr. Sahil Sohi's preferred approach whenever possible. If the tear is in the blood-rich outer 'red zone' of the meniscus, it can be sutured together arthroscopically using all-inside anchors. Preserving your meniscus (rather than trimming it away) protects your knee from developing arthritis 10-15 years later.",
        },
        {
          q: "What is the Internal Brace technique for ACL reconstruction?",
          a: "The Internal Brace is an advanced US-fellowship technique where your reconstructed ACL graft is reinforced with ultra-strong polyethylene fiber-tape and biocomposite anchors. It acts like a seatbelt during healing, preventing re-tears during early rehabilitation and allowing 30-40% faster return to competitive sports.",
        },
      ],
    },
    {
      title: "Avascular Necrosis (AVN) of Hip",
      joint: "Hip & Pelvis",
      symptoms:
        "Groin pain radiating to the outer thigh, stiffness when tying shoes or getting out of a car, worsened after COVID steroids.",
      pathway:
        "In early stages (Stage 1/2), Core Decompression with BMAC stem cells saves the native ball. In advanced collapse (Stage 3/4), Minimally Invasive Ceramic Total Hip Replacement provides immediate pain relief.",
      link: "/specialties#hip-replacement",
      faqAccent: "amber",
      faqs: [
        {
          q: "Can Core Decompression actually save my hip joint from replacement?",
          a: "Yes — if diagnosed early. Core Decompression is a minimally invasive procedure where Dr. Sohi drills small channels through the dead bone area to restore blood supply, often combined with Bone Marrow Aspirate Concentrate (BMAC) stem cell injection. When performed in Stage 1 or early Stage 2 AVN (before the femoral head collapses), it has a 70-80% success rate in halting disease progression and preserving your natural hip for decades.",
        },
        {
          q: "What stage of AVN definitely requires a Total Hip Replacement?",
          a: "Stage 3 (where the femoral head has begun collapsing/flattening) and Stage 4 (with visible arthritis in the socket) both require Ceramic Total Hip Replacement, as the joint surface can no longer be salvaged. At these stages, joint preservation cannot reverse the mechanical damage, and hip replacement provides permanent pain relief with a 25-30 year implant lifespan.",
        },
        {
          q: "I developed AVN after COVID steroids — is this common?",
          a: "Unfortunately yes. Post-COVID steroid-induced AVN has become significantly more common since 2020, especially in patients who received high-dose dexamethasone or methylprednisolone during severe COVID-19. Dr. Sohi recommends any COVID-recovered patient with new-onset groin or hip pain to get an urgent MRI (X-rays often miss early AVN) so early joint-preserving treatment can be initiated.",
        },
        {
          q: "How soon after hip replacement can I walk, drive, or travel?",
          a: "Standing and walking with a walker begins on Day 1 post-surgery. You will be discharged by Day 2-3, walking independently within 2 weeks, and driving comfortably by Week 4. Domestic flights are safe from Week 4, and international travel from Week 6. Most patients return to office desk work within 3 weeks.",
        },
        {
          q: "Are there dietary or lifestyle restrictions after hip replacement?",
          a: "Modern ceramic-on-titanium hip implants allow you to return to virtually all activities including walking, swimming, cycling, yoga, golf, and light gym workouts. You should avoid extreme yoga poses, deep squatting below 90°, and high-impact sports like running or jumping to maximize implant longevity beyond 25-30 years.",
        },
      ],
    },
    {
      title: "Lumbar Slip Disc & Sciatica",
      joint: "Spinal Column",
      symptoms:
        "Shooting electric shock leg pain, numbness in toes, lower back muscle spasm, and difficulty standing erect.",
      pathway:
        "Micro-Tubular Lumbar Decompression dilates muscle fibers instead of cutting them, removing the herniated disc fragment pressing on the sciatic nerve with same-day walking.",
      link: "/specialties#spine-surgery",
      faqAccent: "purple",
      faqs: [
        {
          q: "When is non-surgical physical therapy preferred over spine surgery?",
          a: "Dr. Sahil Sohi always recommends 4-6 weeks of conservative treatment first for most disc conditions. This includes targeted physiotherapy, McKenzie extension exercises, epidural steroid injections, activity modification, and short-term anti-inflammatory medication. About 70-80% of slip disc cases resolve without surgery. Surgery is only recommended if severe radiating leg pain persists beyond 6 weeks, or if there is progressive weakness, foot drop, or loss of bladder/bowel control.",
        },
        {
          q: "How do I know if I actually need spine surgery?",
          a: "Surgery becomes necessary in the following red-flag situations: (1) Severe unremitting sciatica leg pain lasting more than 6 weeks despite proper therapy, (2) Progressive muscle weakness in the leg or foot drop, (3) Cauda Equina Syndrome (saddle numbness, sudden bladder/bowel dysfunction — this is a surgical emergency), or (4) MRI showing large disc fragments compressing multiple nerve roots.",
        },
        {
          q: "Will I be bedridden for months after spine surgery? Is it painful?",
          a: "Absolutely not — that is a myth from old open spine surgery. Dr. Sohi performs micro-tubular decompression through a 15mm incision using tubular retractors that dilate muscle fibers rather than cutting them. Patients walk the same evening of surgery, are discharged within 24 hours, and return to desk work within 10-14 days. Post-op pain is minimal (rated 2-3/10) thanks to preserved back musculature.",
        },
        {
          q: "Will the disc slip again after surgery? What's the recurrence rate?",
          a: "The recurrence rate after modern micro-decompression is only 5-8%. Dr. Sohi minimizes this risk by preserving the majority of your disc and only removing the compressive fragment, keeping natural spine biomechanics intact. Long-term prevention involves core-strengthening exercises, proper lifting posture, weight management, and avoiding prolonged sitting without breaks.",
        },
        {
          q: "Do I need fusion or artificial disc replacement?",
          a: "Only in specific cases. Simple slip disc requires only decompression (no fusion). Fusion or artificial disc replacement is reserved for spinal instability, spondylolisthesis (vertebra slipping forward), or severe multi-level degeneration. Dr. Sohi always attempts to preserve motion segments through minimally invasive decompression before considering fusion.",
        },
      ],
    },
    {
      title: "Recurrent Shoulder Dislocation",
      joint: "Shoulder",
      symptoms:
        "Shoulder popping out of socket during overhead reaching or swimming, apprehension and weakness.",
      pathway:
        "Arthroscopic Bankart & Rotator Cuff repair using high-strength biocomposite anchors to reattach the labrum and stabilize the joint capsule permanently.",
      link: "/specialties#arthroscopy",
      faqAccent: "sky",
      faqs: [
        {
          q: "Is surgery mandatory after just one shoulder dislocation?",
          a: "Not always for the first dislocation, especially in patients over 30. Initial treatment involves 3-4 weeks of sling immobilization and structured shoulder physiotherapy. However, if you are under 30 or actively play contact sports, surgery is strongly recommended after even a single dislocation, since the risk of recurrence exceeds 80% and each subsequent dislocation causes progressive joint damage.",
        },
        {
          q: "What is Bankart Repair and how does it stabilize my shoulder?",
          a: "During shoulder dislocation, a cartilage rim called the labrum tears off the front of the socket, creating a 'pocket' where the shoulder ball can keep slipping out. Arthroscopic Bankart Repair uses tiny biocomposite anchors and sutures to reattach the labrum firmly to the bone, effectively rebuilding the shoulder's natural barrier and permanently stopping recurrent dislocations.",
        },
        {
          q: "How long is the rehab timeline after rotator cuff or Bankart surgery?",
          a: "Week 0-3: Sling immobilization with gentle pendulum exercises. Week 3-6: Sling removed, passive range-of-motion physiotherapy begins. Week 6-12: Active strengthening exercises with resistance bands. Month 3-4: Return to gym and non-contact sports. Month 4-6: Return to contact sports, swimming, and overhead throwing after functional testing confirms full stability.",
        },
      ],
    },
    {
      title: "Non-Union & Malunion Fractures",
      joint: "Trauma Care",
      symptoms:
        "Chronic pain months after an accident, abnormal limb deformity, limb shortening, and failure of bone healing.",
      pathway:
        "3D corrective osteotomy, removal of fibrous scar tissue, bone grafting, and modern locked titanium plating for rapid bone consolidation.",
      link: "/specialties#trauma",
      faqAccent: "red",
      faqs: [
        {
          q: "Why did my previous fracture fail to heal properly?",
          a: "Non-union (failure to heal) can occur due to several factors: inadequate initial fixation stability, poor blood supply to the fracture site, infection, smoking, diabetes, or nutritional deficiency. Dr. Sohi conducts a comprehensive evaluation including CT scans, infection markers, and metabolic workup before planning revision surgery to identify and correct the underlying cause.",
        },
        {
          q: "Can old misaligned bones (malunion) still be corrected years later?",
          a: "Yes, definitely. Even fractures that healed incorrectly 5-10 years ago can be corrected through a procedure called Corrective Osteotomy. Dr. Sohi uses 3D CT planning to precisely realign the bone, restoring proper limb length and mechanical axis. This is especially important for lower limb fractures where malalignment causes early hip or knee arthritis.",
        },
        {
          q: "How long does it take for a non-union fracture to heal after revision?",
          a: "With modern locked titanium plating combined with bone grafting (or BMAC stem cell augmentation), most non-unions heal within 3 to 6 months. Weight bearing typically begins between Week 4 and 8 depending on the bone involved. Full return to normal activities occurs around 6 to 9 months post revision surgery.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      {/* Banner */}
      <section className="pt-12 pb-16 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-500/20">
              <FileText className="w-4 h-4" />
              Patient Educational Resources
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Conditions &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">Treatment Pathways</span>
            </h1>
            <p className="mt-4 text-lg text-slate-300 leading-relaxed font-normal">
              Empowering patients with clear clinical knowledge. Understand the root cause of your joint or spine symptoms and explore Dr. Sahil Sohi&apos;s evidence-based medical solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Symptom Checker Embedded */}
      <SymptomChecker />

      {/* Conditions Grid with FAQs */}
      <section className="py-16 sm:py-24 bg-slate-900/40 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Clinical Reference Guide</span>
            <h2 className="text-3xl font-extrabold text-white mt-1">Common Orthopaedic Conditions We Treat</h2>
            <p className="mt-2 text-sm text-slate-300">
              Select any condition below to read Dr. Sahil Sohi&apos;s specialized protocols. Expand the patient-friendly FAQs to get clear, evidence-based answers to your most common concerns.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {conditions.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-sky-500/40 transition flex flex-col shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs px-2.5 py-1 rounded-md bg-sky-500/15 text-sky-300 font-bold uppercase tracking-wider border border-sky-500/25">
                      {item.joint}
                    </span>
                    <Activity className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 text-xs text-slate-300 mb-4">
                    <strong className="block text-amber-400 mb-0.5">Key Symptoms:</strong>
                    {item.symptoms}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">{item.pathway}</p>
                </div>

                {/* Interactive Patient FAQ Accordion */}
                <ConditionFAQ
                  title={`Patient FAQs — ${item.title}`}
                  items={item.faqs}
                  accentColor={item.faqAccent}
                />

                <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                  <Link
                    href={item.link}
                    className="text-xs font-bold text-sky-400 hover:text-sky-300 transition flex items-center gap-1 group"
                  >
                    <span>View Full Procedure Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                  </Link>
                  <Link
                    href="/book"
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/30 font-bold text-xs transition"
                  >
                    Consult Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
