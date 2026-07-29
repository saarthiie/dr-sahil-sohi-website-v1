"use client";

import React, { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Cylinder, Box, Float } from "@react-three/drei";
import * as THREE from "three";
import { CheckCircle2, Sliders, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

type ModelType = "knee" | "hip" | "arthroscopy" | "spine";

// Static clinical info per model (no interactive hotspots in-scene — model is just rotate/zoom)
interface ModelInfo {
  title: string;
  description: string;
  benefits: string[];
  recoveryTime: string;
  hospitalStay: string;
  anesthesia: string;
}

const MODEL_INFO: Record<ModelType, ModelInfo> = {
  knee: {
    title: "Robotic Knee Replacement (TKA/UKA)",
    description:
      "Dr. Sahil Sohi uses AI-guided robotic technology and high-flex titanium implants contoured to each patient's native knee anatomy. 3D CT mapping guides a robotic arm to make sub-millimeter (0.5mm) precision bone cuts for perfect ligament balancing and faster rehabilitation.",
    benefits: [
      "0.5mm robotic alignment accuracy for long implant life",
      "Sub-vastus muscle-sparing incision (no quadriceps cut)",
      "High-flex implants allow full squatting up to 135°",
      "High-crosslinked polyethylene lasting 25–30+ years",
    ],
    recoveryTime: "Walk within 6-24 hours; stairs by Week 2",
    hospitalStay: "2–3 days",
    anesthesia: "Regional nerve block (painless)",
  },
  hip: {
    title: "Total & Bipolar Hip Arthroplasty",
    description:
      "Minimally invasive ceramic-on-titanium hip replacement for arthritis and Avascular Necrosis (AVN). Porous titanium sockets press into the pelvis for biological bone ingrowth, while Biolox Delta ceramic heads provide ultra-smooth articulation with zero metal ion release.",
    benefits: [
      "Ceramic-on-titanium construction for 25+ year durability",
      "3–4 inch muscle-sparing posterior approach",
      "< 0.5% dislocation risk with 36mm large femoral heads",
      "Permanent cure for Stage 3/4 Avascular Necrosis",
    ],
    recoveryTime: "Walk on Day 1, drive by Week 4",
    hospitalStay: "2–3 days",
    anesthesia: "Spinal / epidural",
  },
  arthroscopy: {
    title: "Keyhole Arthroscopy & Sports Repair",
    description:
      "4mm buttonhole incisions replace large open cuts. A high-definition 4K fiber-optic camera and micro-instruments allow Dr. Sohi to reconstruct ACL/PCL tears, repair menisci, and reattach rotator cuffs without dividing muscle tissue. Internal Brace fiber-tape reinforcement accelerates athlete return-to-play.",
    benefits: [
      "4mm keyhole incisions (no long scars)",
      "Internal Brace fiber-tape for accelerated rehab",
      "Same-day discharge, minimal blood loss",
      "Return to competitive sports in 4–6 months",
    ],
    recoveryTime: "Walk with brace same day; sports at 5 months",
    hospitalStay: "Day-care (23-hour stay)",
    anesthesia: "Regional / general anesthesia",
  },
  spine: {
    title: "Minimally Invasive Spine Decompression",
    description:
      "Micro-tubular lumbar and cervical decompression uses a small tubular retractor that gently dilates spinal muscles instead of stripping them from the bone. Pin-point removal of herniated disc fragments relieves sciatica instantly while preserving core strength and spinal stability.",
    benefits: [
      "15mm incision — no long back scars",
      "100% relief from radiating sciatica leg pain",
      "< 30ml blood loss; no transfusion needed",
      "Walk the same evening of surgery",
    ],
    recoveryTime: "Walking same evening; desk work in 10–14 days",
    hospitalStay: "24 hours",
    anesthesia: "General / spinal anesthesia",
  },
};

// 3D Scene — no hotspots, just the anatomical model rotating gently
const ExplainerScene: React.FC<{ model: ModelType }> = ({ model }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      {model === "knee" && (
        <group>
          <Cylinder args={[0.5, 0.4, 1.2, 32]} position={[0, 0.8, 0]}>
            <meshStandardMaterial color="#E2E8F0" roughness={0.2} metalness={0.7} />
          </Cylinder>
          <Cylinder args={[0.45, 0.45, 0.25, 32]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#38BDF8" roughness={0.1} transparent opacity={0.9} />
          </Cylinder>
          <Cylinder args={[0.4, 0.5, 1.2, 32]} position={[0, -0.8, 0]}>
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </Cylinder>
        </group>
      )}

      {model === "hip" && (
        <group position={[0.5, -0.2, 0]}>
          <Sphere args={[0.6, 32, 32]} position={[-0.8, 0.5, 0]}>
            <meshPhysicalMaterial color="#0EA5E9" roughness={0.05} metalness={0.9} />
          </Sphere>
          <Cylinder args={[0.2, 0.35, 1.2, 16]} position={[0, -0.4, 0]} rotation={[0, 0, -0.4]}>
            <meshStandardMaterial color="#CBD5E1" metalness={0.8} />
          </Cylinder>
        </group>
      )}

      {model === "arthroscopy" && (
        <group>
          <Sphere args={[0.7, 32, 32]} position={[0, 0, 0]}>
            <meshPhysicalMaterial color="#0F172A" transparent opacity={0.4} roughness={0.2} />
          </Sphere>
          <Cylinder args={[0.06, 0.06, 1.6, 16]} position={[0.3, 0.4, 0]} rotation={[0, 0, -0.5]}>
            <meshBasicMaterial color="#10B981" />
          </Cylinder>
          <Box args={[0.2, 0.8, 0.2]} position={[-0.3, 0, 0]} rotation={[0.2, 0, 0.3]}>
            <meshStandardMaterial color="#38BDF8" />
          </Box>
        </group>
      )}

      {model === "spine" && (
        <group>
          {[0.6, 0, -0.6].map((y, i) => (
            <Cylinder key={i} args={[0.5, 0.55, 0.35, 16]} position={[0, y, 0]}>
              <meshStandardMaterial color="#F1F5F9" roughness={0.3} />
            </Cylinder>
          ))}
          {[0.3, -0.3].map((y, i) => (
            <Cylinder key={i} args={[0.52, 0.52, 0.15, 16]} position={[0, y, 0]}>
              <meshPhysicalMaterial color="#0EA5E9" transparent opacity={0.8} roughness={0.1} />
            </Cylinder>
          ))}
        </group>
      )}
    </group>
  );
};

export const MedicalExplainer3D: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ModelType>("knee");
  const [isMounted, setIsMounted] = useState(false);
  const [sliderValue, setSliderValue] = useState<number>(50);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const tabs: { id: ModelType; label: string; subtitle: string }[] = [
    { id: "knee", label: "1. Robotic Knee (TKA/UKA)", subtitle: "AI Laser Alignment" },
    { id: "hip", label: "2. Hip Replacement", subtitle: "Ceramic & AVN Cure" },
    { id: "arthroscopy", label: "3. Arthroscopy", subtitle: "Keyhole Ligament Repair" },
    { id: "spine", label: "4. Spine Surgery", subtitle: "Vertebral Decompression" },
  ];

  const info = MODEL_INFO[activeTab];

  return (
    <div className="w-full bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden text-white">
      {/* Top Section Header */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3 border border-sky-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive 3D Clinical Suite
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Explore Advanced Joint & Spine Procedures
          </h2>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Drag to rotate the 3D anatomical models, pinch or scroll to zoom. The model will gently auto-rotate when idle. Switch tabs to examine each of Dr. Sahil Sohi&apos;s US-fellowship surgical protocols.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {tabs.map((t) => {
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`p-3.5 rounded-2xl text-left transition-all border flex flex-col justify-between ${
                  isActive
                    ? "bg-gradient-to-br from-sky-500 to-sky-600 text-white border-sky-400 shadow-lg shadow-sky-500/25 scale-102 font-bold"
                    : "bg-slate-950/80 hover:bg-slate-800/80 text-slate-300 border-slate-800"
                }`}
              >
                <span className="text-sm font-bold truncate">{t.label}</span>
                <span className={`text-xs mt-1 truncate ${isActive ? "text-sky-100 font-normal" : "text-slate-400"}`}>
                  {t.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Viewer Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
        {/* Left: 3D Canvas (7 cols) — rotate/zoom only, no hotspots */}
        <div className="lg:col-span-7 relative bg-slate-950/50 min-h-[400px] flex flex-col justify-between p-4">
          <div className="absolute top-4 left-4 z-10 text-xs font-mono bg-slate-900/90 text-sky-300 px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Drag to rotate · Scroll to zoom
          </div>

          <div className="flex-1 w-full relative">
            {isMounted ? (
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                    Loading 3D Model...
                  </div>
                }
              >
                <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
                  <ambientLight intensity={0.8} />
                  <pointLight position={[10, 10, 10]} intensity={1.5} color="#0EA5E9" />
                  <pointLight position={[-10, -10, -10]} intensity={1.0} color="#10B981" />
                  <directionalLight position={[0, 5, 5]} intensity={1.0} />

                  <ExplainerScene model={activeTab} />

                  <OrbitControls
                    enableZoom
                    enablePan={false}
                    minDistance={2.5}
                    maxDistance={7}
                    enableDamping
                    dampingFactor={0.05}
                  />
                </Canvas>
              </Suspense>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400" />
            )}
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-slate-800/80 text-xs text-slate-400">
            <span>Model: {info.title}</span>
          </div>
        </div>

        {/* Right: Clinical Info Panel (5 cols) — no hotspot selection needed */}
        <div className="lg:col-span-5 bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="bg-slate-950 p-6 rounded-2xl border border-sky-500/30 shadow-xl space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/10 rounded-bl-full pointer-events-none" />
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-md bg-sky-500/20 text-sky-400 font-bold text-xs uppercase tracking-wider">
                  Procedure Overview
                </span>
                <ShieldCheck className="w-5 h-5 text-sky-400" />
              </div>

              <h3 className="text-xl font-bold text-white">{info.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{info.description}</p>

              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs sm:text-sm font-medium space-y-1">
                <div className="font-bold text-emerald-400 uppercase tracking-wider text-[11px]">
                  Key Clinical Benefits
                </div>
                {info.benefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Before vs After Slider */}
          <div className="space-y-4">
            <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                <span className="text-amber-400 flex items-center gap-1">
                  <Sliders className="w-3.5 h-3.5" />
                  Before vs After
                </span>
                <span className="text-sky-400">{sliderValue}% Mobility Restored</span>
              </div>

              <div className="relative h-14 bg-slate-900 rounded-xl overflow-hidden border border-slate-700 flex items-center px-4 text-xs font-semibold">
                <div
                  className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-red-500/30 via-amber-500/30 to-transparent transition-all pointer-events-none"
                  style={{ width: `${100 - sliderValue}%` }}
                />
                <div
                  className="absolute right-0 top-0 bottom-0 bg-gradient-to-l from-emerald-500/40 via-sky-500/40 to-transparent transition-all pointer-events-none"
                  style={{ width: `${sliderValue}%` }}
                />
                <div className="relative z-10 w-full flex justify-between items-center text-[11px] sm:text-xs">
                  <span className={sliderValue < 50 ? "text-amber-300 font-bold" : "text-slate-400"}>
                    ⚠️ Pain & Stiffness
                  </span>
                  <span className={sliderValue >= 50 ? "text-emerald-300 font-bold" : "text-slate-400"}>
                    ✨ Restored Mobility
                  </span>
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
              />
            </div>

            {/* Quick Recovery Metrics */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs sm:text-sm divide-y divide-slate-900">
              <div className="flex justify-between py-2">
                <span className="text-slate-400 font-medium">Recovery:</span>
                <strong className="text-emerald-400 font-bold text-right">{info.recoveryTime}</strong>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-400 font-medium">Hospital Stay:</span>
                <strong className="text-white font-semibold text-right">{info.hospitalStay}</strong>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-400 font-medium">Anesthesia:</span>
                <strong className="text-sky-300 font-semibold text-right">{info.anesthesia}</strong>
              </div>
            </div>

            <a
              href="/book"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 group"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Consult Dr. Sohi For This Procedure</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
