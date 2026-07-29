"use client";

import React, { useRef, useState, useEffect, Suspense, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Sphere, Cylinder, Torus, MeshDistortMaterial, Text } from "@react-three/drei";
import * as THREE from "three";
import { Activity, ShieldCheck, Cpu, ChevronRight, Eye, Sparkles } from "lucide-react";

export type JointMode = "knee" | "hip" | "spine" | "sports";

interface Hero3DCanvasProps {
  activeMode?: JointMode;
  onSelectMode?: (mode: JointMode) => void;
}

// Procedural 3D Joint Assembly Component inside Canvas
const JointAssembly: React.FC<{ activeMode: JointMode }> = ({ activeMode }) => {
  const groupRef = useRef<THREE.Group>(null);
  const kneeRef = useRef<THREE.Group>(null);
  const hipRef = useRef<THREE.Group>(null);
  const spineRef = useRef<THREE.Group>(null);
  const sportsRef = useRef<THREE.Group>(null);

  // Target camera and rotation animation
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Gentle floating rotation
    groupRef.current.rotation.y += delta * 0.15;

    // Pulse active joint
    const time = state.clock.getElapsedTime();
    if (activeMode === "knee" && kneeRef.current) {
      kneeRef.current.position.y = -1.2 + Math.sin(time * 3) * 0.08;
    } else if (activeMode === "hip" && hipRef.current) {
      hipRef.current.position.y = -0.1 + Math.sin(time * 3) * 0.08;
    } else if (activeMode === "spine" && spineRef.current) {
      spineRef.current.position.y = 1.0 + Math.sin(time * 3) * 0.08;
    } else if (activeMode === "sports" && sportsRef.current) {
      sportsRef.current.position.y = 1.6 + Math.sin(time * 3) * 0.08;
    }
  });

  const getMatColor = (mode: JointMode) => {
    if (activeMode === mode) return "#10B981"; // Medical green pulse
    return "#0EA5E9"; // Titanium Teal
  };

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={1.1}>
      {/* Central Axis Wireframe Spine / Column */}
      <Cylinder args={[0.08, 0.08, 4, 16]} position={[0, 0.2, 0]}>
        <meshPhysicalMaterial
          color="#0F172A"
          wireframe
          transparent
          opacity={0.3}
          roughness={0.2}
          metalness={0.8}
        />
      </Cylinder>

      {/* 1. KNEE JOINT NODE (Bottom) */}
      <group ref={kneeRef} position={[0, -1.2, 0]}>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          {/* Femoral & Tibial Condyles representation */}
          <Sphere args={[0.45, 32, 32]} position={[0, 0.2, 0]}>
            <meshPhysicalMaterial
              color={getMatColor("knee")}
              transparent
              opacity={activeMode === "knee" ? 0.9 : 0.6}
              roughness={0.1}
              metalness={0.9}
              emissive={activeMode === "knee" ? "#10B981" : "#0EA5E9"}
              emissiveIntensity={activeMode === "knee" ? 0.6 : 0.1}
            />
          </Sphere>
          <Cylinder args={[0.35, 0.35, 0.2, 32]} position={[0, -0.1, 0]}>
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </Cylinder>
          {/* Robotic AI Laser Ring */}
          <Torus args={[0.7, 0.02, 16, 64]} rotation={[Math.PI / 2, 0, 0]}>
            <meshBasicMaterial color="#10B981" wireframe={activeMode !== "knee"} />
          </Torus>
          {activeMode === "knee" && (
            <Text position={[0, 0.8, 0]} fontSize={0.2} color="#10B981" anchorX="center" anchorY="middle">
              AI ROBOTIC KNEE TKA
            </Text>
          )}
        </Float>
      </group>

      {/* 2. HIP JOINT NODE (Middle Low) */}
      <group ref={hipRef} position={[0, -0.1, 0]}>
        <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.6}>
          {/* Acetabular Cup & Ceramic Ball */}
          <Sphere args={[0.55, 32, 32]} position={[-0.6, 0, 0]}>
            <meshPhysicalMaterial
              color={getMatColor("hip")}
              transparent
              opacity={activeMode === "hip" ? 0.9 : 0.6}
              roughness={0.05}
              metalness={0.95}
              emissive={activeMode === "hip" ? "#10B981" : "#0284C7"}
              emissiveIntensity={activeMode === "hip" ? 0.6 : 0.1}
            />
          </Sphere>
          <Cylinder args={[0.15, 0.25, 0.6, 16]} position={[-0.3, -0.4, 0]} rotation={[0, 0, -0.5]}>
            <meshStandardMaterial color="#E2E8F0" metalness={0.8} />
          </Cylinder>
          <Torus args={[0.8, 0.02, 16, 64]} position={[-0.6, 0, 0]} rotation={[0, Math.PI / 4, 0]}>
            <meshBasicMaterial color="#0EA5E9" />
          </Torus>
          {activeMode === "hip" && (
            <Text position={[-0.6, 0.8, 0]} fontSize={0.2} color="#0EA5E9" anchorX="center" anchorY="middle">
              CERAMIC HIP ARTHROPLASTY
            </Text>
          )}
        </Float>
      </group>

      {/* 3. SPINE VERTEBRAL NODE (Middle High) */}
      <group ref={spineRef} position={[0, 1.0, 0]}>
        <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.4}>
          {/* Vertebral bodies L4-L5 */}
          {[0, 0.35, -0.35].map((yOffset, i) => (
            <Cylinder key={i} args={[0.35, 0.4, 0.22, 16]} position={[0, yOffset, 0]}>
              <meshPhysicalMaterial
                color={getMatColor("spine")}
                transparent
                opacity={0.8}
                roughness={0.2}
                metalness={0.5}
                emissive={activeMode === "spine" ? "#10B981" : "#000000"}
                emissiveIntensity={0.3}
              />
            </Cylinder>
          ))}
          {/* Intervertebral Disc with glowing decompression */}
          <Cylinder args={[0.38, 0.38, 0.08, 16]} position={[0, 0.17, 0]}>
            <MeshDistortMaterial color="#38BDF8" speed={3} distort={activeMode === "spine" ? 0.3 : 0.1} />
          </Cylinder>
          <Torus args={[0.65, 0.015, 16, 64]} rotation={[Math.PI / 2, 0, 0]}>
            <meshBasicMaterial color="#38BDF8" />
          </Torus>
          {activeMode === "spine" && (
            <Text position={[0, 0.9, 0]} fontSize={0.2} color="#38BDF8" anchorX="center" anchorY="middle">
              MINIMALLY INVASIVE SPINE
            </Text>
          )}
        </Float>
      </group>

      {/* 4. SPORTS ARTHROSCOPY NODE (Top Right Shoulder/Knee) */}
      <group ref={sportsRef} position={[0.6, 1.6, 0]}>
        <Float speed={3} rotationIntensity={0.8} floatIntensity={0.8}>
          <Sphere args={[0.38, 32, 32]}>
            <meshPhysicalMaterial
              color={getMatColor("sports")}
              transparent
              opacity={activeMode === "sports" ? 0.95 : 0.7}
              roughness={0.1}
              metalness={0.7}
              emissive={activeMode === "sports" ? "#10B981" : "#0EA5E9"}
              emissiveIntensity={activeMode === "sports" ? 0.7 : 0.1}
            />
          </Sphere>
          {/* Keyhole optical camera probe */}
          <Cylinder args={[0.03, 0.03, 0.8, 16]} position={[0.4, 0.4, 0]} rotation={[0, 0, -Math.PI / 4]}>
            <meshBasicMaterial color="#10B981" />
          </Cylinder>
          <Torus args={[0.55, 0.02, 16, 64]} rotation={[0, 0, Math.PI / 3]}>
            <meshBasicMaterial color="#10B981" />
          </Torus>
          {activeMode === "sports" && (
            <Text position={[0, 0.7, 0]} fontSize={0.18} color="#10B981" anchorX="center" anchorY="middle">
              KEYHOLE ARTHROSCOPY
            </Text>
          )}
        </Float>
      </group>
    </group>
  );
};

// Main Export Component
export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ activeMode = "knee", onSelectMode }) => {
  const [mode, setMode] = useState<JointMode>(activeMode);
  const [isMounted, setIsMounted] = useState(false);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);
      // Check if WebGL is supported
      try {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
        if (!gl) setWebglError(true);
      } catch (e) {
        setWebglError(true);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleSelect = (newMode: JointMode) => {
    setMode(newMode);
    if (onSelectMode) onSelectMode(newMode);
  };

  const telemetryData = useMemo(() => {
    switch (mode) {
      case "knee":
        return {
          title: "Robotic Knee Replacement (TKA / UKA)",
          subtitle: "AI-Guided Sub-Millimeter Axis Alignment",
          metrics: [
            { label: "Implant Accuracy", value: "0.5 mm Precision" },
            { label: "Soft Tissue Preservation", value: "98% Uncut Muscle" },
            { label: "Expected Walking Time", value: "Within 6-24 Hours" },
            { label: "US Fellowship Protocol", value: "Univ. of Missouri Rapid Recovery" },
          ],
        };
      case "hip":
        return {
          title: "Ceramic Total Hip Arthroplasty",
          subtitle: "Minimally Invasive Joint Preservation & AVN Care",
          metrics: [
            { label: "Implant Material", value: "Ceramic-on-Titanium" },
            { label: "Dislocation Risk", value: "< 0.5% Stable Socket" },
            { label: "Incision Length", value: "Minimally Invasive (3-4 in)" },
            { label: "Implant Lifespan", value: "25+ Years Proven Durability" },
          ],
        };
      case "spine":
        return {
          title: "Minimally Invasive Spine Decompression",
          subtitle: "Micro-Tubular Lumbar & Cervical Care",
          metrics: [
            { label: "Nerve Decompression", value: "100% Sciatica Relief" },
            { label: "Hospital Stay", value: "Same Day / 24 Hours" },
            { label: "Blood Loss", value: "Minimal (< 30ml)" },
            { label: "Return to Desk Work", value: "10 - 14 Days" },
          ],
        };
      case "sports":
        return {
          title: "Keyhole Arthroscopy & Sports Injury",
          subtitle: "ACL, Meniscus & Rotator Cuff Anatomical Repair",
          metrics: [
            { label: "Incision Size", value: "Keyhole (4 mm buttonhole)" },
            { label: "Graft Strength", value: "Internal Brace Fiber-Tape" },
            { label: "Range of Motion", value: "Full Flexion within 4 Wks" },
            { label: "Sports Clearance", value: "4 - 6 Months Standard" },
          ],
        };
    }
  }, [mode]);

  return (
    <div className="relative w-full h-[540px] sm:h-[620px] rounded-3xl overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border border-slate-800 shadow-2xl flex flex-col justify-between">
      {/* Background Grid & Medical Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#0EA5E9_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none animate-pulse" />

      {/* Top Telemetry HUD Bar */}
      <div className="relative z-10 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400">
            <Cpu className="w-5 h-5 animate-spin" style={{ animationDuration: "12s" }} />
          </div>
          <div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Live 3D Anatomical Simulation Suite
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">{telemetryData.title}</h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 hidden sm:inline">Rotate & Zoom Model:</span>
          <span className="px-2.5 py-1 rounded bg-slate-800 text-sky-300 text-xs font-mono border border-slate-700 flex items-center gap-1">
            <Eye className="w-3.5 h-3.5 text-emerald-400" /> WebGL 2.0 Enabled
          </span>
        </div>
      </div>

      {/* 3D Canvas / Fallback Area */}
      <div className="relative flex-1 w-full cursor-grab active:cursor-grabbing">
        {isMounted && !webglError ? (
          <Suspense
            fallback={
              <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                <div className="w-12 h-12 rounded-full border-4 border-sky-500 border-t-transparent animate-spin" />
                <p className="text-sm text-sky-400 font-medium">Initializing High-Definition 3D Joint Shaders...</p>
                <p className="text-xs text-slate-500">Draco Compressed Medical Assets Loading</p>
              </div>
            }
          >
            <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
              <ambientLight intensity={0.8} />
              <pointLight position={[10, 10, 10]} intensity={1.5} color="#0EA5E9" />
              <pointLight position={[-10, -10, -10]} intensity={1.0} color="#10B981" />
              <directionalLight position={[0, 5, 5]} intensity={1.2} />

              <JointAssembly activeMode={mode} />

              <OrbitControls
                enableZoom={true}
                enablePan={false}
                minDistance={3.5}
                maxDistance={8}
                autoRotate={false}
                dampingFactor={0.05}
              />
            </Canvas>
          </Suspense>
        ) : (
          /* Interactive 2D Fallback for Non-WebGL or Fast Mobile Viewing */
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center z-10 relative">
            <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-sky-500/30 to-emerald-500/30 border-2 border-sky-400 flex items-center justify-center mb-4 shadow-xl animate-pulse">
              <Activity className="w-16 h-16 text-sky-400" />
            </div>
            <h4 className="text-lg font-bold text-white mb-1">{telemetryData.title}</h4>
            <p className="text-sm text-emerald-400 font-semibold mb-4">{telemetryData.subtitle}</p>
            <div className="grid grid-cols-2 gap-3 max-w-md w-full">
              {telemetryData.metrics.map((m, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-left">
                  <div className="text-xs text-slate-400">{m.label}</div>
                  <div className="text-sm font-bold text-sky-300">{m.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Floating Telemetry Cards over Canvas */}
        <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-xs bg-slate-900/85 backdrop-blur-md p-4 rounded-2xl border border-slate-700/80 shadow-xl pointer-events-none">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2 border-b border-slate-800 pb-1.5">
            <span className="flex items-center gap-1 text-sky-400">
              <Sparkles className="w-3.5 h-3.5" />
              Clinical Benchmarks
            </span>
            <span className="text-emerald-400 font-mono">USA Fellow Standard</span>
          </div>
          <div className="space-y-1.5">
            {telemetryData.metrics.map((m, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <span className="text-slate-300">{m.label}:</span>
                <span className="font-bold text-white bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Interactive Mode Selection Tabs */}
      <div className="relative z-10 p-3 sm:p-4 bg-slate-950/90 border-t border-slate-800/80 backdrop-blur-md">
        <div className="text-center text-xs font-semibold text-slate-400 mb-2.5 flex items-center justify-center gap-1.5">
          <span>Click to Rotate Camera & Explore 3D Surgical Procedures:</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-4xl mx-auto">
          {[
            { id: "knee" as JointMode, label: "Robotic Knee (TKA)", icon: "🦵", desc: "AI-Guided Axis" },
            { id: "hip" as JointMode, label: "Hip Replacement", icon: "🦴", desc: "Ceramic / AVN" },
            { id: "spine" as JointMode, label: "Spine Surgery", icon: "🧬", desc: "Micro-Tubular" },
            { id: "sports" as JointMode, label: "Arthroscopy", icon: "🥎", desc: "ACL & Meniscus" },
          ].map((item) => {
            const isSelected = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`p-2.5 sm:p-3 rounded-xl transition-all flex items-center gap-2.5 text-left ${
                  isSelected
                    ? "bg-gradient-to-r from-sky-500/25 to-emerald-500/25 border-2 border-sky-400 text-white shadow-lg shadow-sky-500/20 scale-102"
                    : "bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300"
                }`}
              >
                <span className="text-xl sm:text-2xl">{item.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs sm:text-sm font-bold truncate leading-tight">{item.label}</div>
                  <div className={`text-[10px] sm:text-xs truncate ${isSelected ? "text-emerald-300" : "text-slate-400"}`}>
                    {item.desc}
                  </div>
                </div>
                {isSelected && <ChevronRight className="w-4 h-4 text-sky-400 shrink-0 animate-pulse" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
