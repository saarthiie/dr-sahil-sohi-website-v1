import React from "react";
import { HomeClient } from "@/components/home/HomeClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-slate-950 text-white">
      <HomeClient />
    </main>
  );
}
