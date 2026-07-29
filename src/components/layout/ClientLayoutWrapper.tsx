"use client";

import React from "react";
import { AccessibilityProvider } from "@/context/AccessibilityContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/whatsapp/WhatsAppFloat";
import { SchemaMarkup } from "@/components/seo/SchemaMarkup";

export const ClientLayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AccessibilityProvider>
      <SchemaMarkup />
      <div className="min-h-screen w-full overflow-x-hidden flex flex-col bg-slate-950 text-white selection:bg-sky-500 selection:text-white">
        <Header />
        <main className="flex-1 w-full pb-16 sm:pb-0">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </AccessibilityProvider>
  );
};
