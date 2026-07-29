"use client";

import React from "react";
import { SOCIAL_LINKS, WHATSAPP_LINK } from "@/db/seed-data";
import { openExternalUrl } from "@/utils/openExternalUrl";

/* ── Custom brand SVG icons (lucide removed brand icons for trademark reasons) ── */

const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const YoutubeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.07zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);

interface SocialLinksProps {
  variant?: "row" | "buttons";
  size?: "sm" | "md";
  className?: string;
}

/**
 * Renders the practice's social media + WhatsApp links.
 * Each link opens in a new tab using the official profile URLs.
 * `api.whatsapp.com` is used (instead of wa.me) to avoid ad-blocker blocking.
 */
export const SocialLinks: React.FC<SocialLinksProps> = ({ variant = "row", size = "md", className = "" }) => {
  const items = [
    { label: "Facebook", href: SOCIAL_LINKS.facebook, Icon: FacebookIcon, color: "hover:bg-[#1877F2] hover:border-[#1877F2]" },
    { label: "YouTube", href: SOCIAL_LINKS.youtube, Icon: YoutubeIcon, color: "hover:bg-[#FF0000] hover:border-[#FF0000]" },
    { label: "Instagram", href: SOCIAL_LINKS.instagram, Icon: InstagramIcon, color: "hover:bg-gradient-to-br hover:from-[#E4405F] hover:to-[#F77737] hover:border-[#E4405F]" },
    { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, Icon: LinkedinIcon, color: "hover:bg-[#0A66C2] hover:border-[#0A66C2]" },
    { label: "WhatsApp", href: WHATSAPP_LINK, Icon: WhatsAppIcon, color: "hover:bg-[#25D366] hover:border-[#25D366]" },
  ];

  if (variant === "buttons") {
    return (
      <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
        {items.map((item) => {
          const Icon = item.Icon;
          return (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => openExternalUrl(item.href, e)}
              aria-label={`Visit Dr. Sahil Sohi on ${item.label} (opens in a new tab)`}
              title={`${item.label} — Opens official profile in a new tab`}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-slate-300 border border-slate-700 transition hover:text-white cursor-pointer active:scale-95 ${item.color}`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-xs font-bold">{item.label}</span>
            </a>
          );
        })}
      </div>
    );
  }

  const boxSize = size === "sm" ? "w-8 h-8 rounded-lg" : "w-10 h-10 rounded-xl";
  const iconSize = size === "sm" ? "w-4 h-4" : "w-5 h-5";

  // Default: compact icon row
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {items.map((item) => {
        const Icon = item.Icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => openExternalUrl(item.href, e)}
            aria-label={`Visit Dr. Sahil Sohi on ${item.label} (opens in a new tab)`}
            title={`${item.label} — Opens official profile in a new tab`}
            className={`${boxSize} flex items-center justify-center bg-slate-900 text-slate-300 border border-slate-700 transition hover:text-white hover:scale-110 cursor-pointer active:scale-95 ${item.color}`}
          >
            <Icon className={iconSize} />
          </a>
        );
      })}
    </div>
  );
};

export { FacebookIcon, YoutubeIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon };
