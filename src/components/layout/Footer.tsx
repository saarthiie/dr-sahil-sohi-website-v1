import React from "react";
import Link from "next/link";
import { WHATSAPP_LINK, WHATSAPP_NUMBER, EMERGENCY_PHONE } from "@/db/seed-data";
import { SocialLinks } from "@/components/social/SocialLinks";
import { Activity, MapPin, Phone, Clock, Award, Shield, ArrowRight, MessageCircle } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          {/* Col 1: Bio */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center text-white shadow-lg">
                <Activity className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Dr. Sahil Sohi</span>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              US-Fellowship Trained Orthopaedic and Spine Surgeon practicing at Fortis Healthcare, Okhla Road, New Delhi. Specializing in Robotic Joint Replacement (TKA/UKA), Minimally Invasive Hip Replacement, Arthroscopy, and Spine Trauma.
            </p>
            <div className="flex flex-col gap-2 pt-2 text-xs">
              <div className="flex items-center gap-2 text-sky-400 bg-sky-500/10 p-2 rounded-lg border border-sky-500/20">
                <Award className="w-4 h-4 shrink-0" />
                <span>Fellowship in Joint Replacement &amp; Arthroscopy — University of Missouri, USA</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
                <Shield className="w-4 h-4 shrink-0" />
                <span>Practicing exclusively at Fortis Healthcare, Okhla Road, New Delhi</span>
              </div>
            </div>
          </div>

          {/* Col 2: Specialties */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-base uppercase tracking-wider">3D Surgical Specialties</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/specialties#robotic-knee" className="hover:text-sky-400 transition flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-sky-500" /><span>Robotic Knee Replacement (TKA/UKA)</span></Link></li>
              <li><Link href="/specialties#hip-replacement" className="hover:text-sky-400 transition flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-sky-500" /><span>Total &amp; Bipolar Hip Arthroplasty</span></Link></li>
              <li><Link href="/specialties#arthroscopy" className="hover:text-sky-400 transition flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-sky-500" /><span>Arthroscopy &amp; Sports Injury Repair</span></Link></li>
              <li><Link href="/specialties#spine-surgery" className="hover:text-sky-400 transition flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-sky-500" /><span>Minimally Invasive Spine Surgery</span></Link></li>
              <li><Link href="/specialties#trauma" className="hover:text-sky-400 transition flex items-center gap-1.5"><ArrowRight className="w-3.5 h-3.5 text-sky-500" /><span>Complex Trauma &amp; Fracture Care</span></Link></li>
            </ul>
          </div>

          {/* Col 3: OPD */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-base uppercase tracking-wider">OPD Location</h3>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <div className="font-bold text-white mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Fortis Escorts — Okhla Road</span>
                </div>
                <p className="text-slate-400">Escorts Heart Institute &amp; Research Centre, Okhla Road, New Delhi 110025</p>
                <div className="text-sky-400 font-medium mt-1 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Mon, Wed, Fri (10:00 AM - 02:00 PM)
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Contact */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-base uppercase tracking-wider">Direct Connect</h3>
            <p className="text-xs text-slate-300">
              For priority appointments, insurance pre-authorization, or emergency X-ray report reviews:
            </p>
            <div className="space-y-2.5 text-sm">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30 transition font-semibold">
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Consult</span>
              </a>
              <a href={EMERGENCY_PHONE} className="flex items-center gap-3 p-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl border border-slate-800 transition font-semibold">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{WHATSAPP_NUMBER}</span>
              </a>
              <Link href="/book" className="block text-center py-3 px-4 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-bold shadow-lg transition">
                Book Online Appointment
              </Link>
            </div>

            {/* Social media icons */}
            <div className="pt-3">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">Follow Dr. Sohi</div>
              <SocialLinks variant="row" />
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Dr. Sahil Sohi. All rights reserved. US Fellowship Trained Orthopaedic Surgeon.</p>
          <p className="text-center sm:text-right max-w-lg">
            Disclaimer: 3D interactive models and medical descriptions are for educational purposes. For exact clinical diagnosis, please consult Dr. Sahil Sohi at Fortis Healthcare, Okhla Road, New Delhi.
          </p>
        </div>
      </div>
    </footer>
  );
};
