import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { ClientLayoutWrapper } from "@/components/layout/ClientLayoutWrapper";

export const metadata: Metadata = {
  title: {
    default: "Dr. Sahil Sohi | Top Orthopaedic, Robotic Joint Replacement & Spine Surgeon in Delhi NCR",
    template: "%s | Dr. Sahil Sohi - US Fellowship Surgeon",
  },
  description:
    "Dr. Sahil Sohi is a US-fellowship trained Orthopaedic and Spine Surgeon in Delhi NCR specializing in Robotic Knee & Hip Replacement, Arthroscopy, Trauma, and Minimally Invasive Spine Surgery.",
  keywords: [
    "Best Robotic Knee Replacement Surgeon Delhi",
    "Partial Knee Replacement",
    "Total Knee Arthroplasty",
    "Hip Replacement Surgeon Delhi",
    "Avascular Necrosis Treatment",
    "ACL Tear Surgery Delhi",
    "Minimally Invasive Spine Surgeon",
    "Dr Sahil Sohi",
    "Fortis Healthcare Orthopaedics",
    "Fortis Escorts Okhla Joint Replacement",
    "US Fellowship Orthopedic Surgeon India",
  ],
  authors: [{ name: "Dr. Sahil Sohi", url: "https://drsahilsohi.com" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://drsahilsohi.com",
    title: "Dr. Sahil Sohi | Top Orthopaedic & Spine Surgeon in Delhi NCR",
    description:
      "Restoring Mobility, Eliminating Pain. Expert Surgical & Minimally Invasive Care by Dr. Sahil Sohi (Fellowship Trained - Univ. of Missouri, USA).",
    siteName: "Dr. Sahil Sohi Orthopaedic Center",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth text-size-normal">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className="bg-slate-950 text-white antialiased selection:bg-sky-500 selection:text-white overflow-x-hidden w-full">
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
      </body>
    </html>
  );
}
