import { NextResponse } from "next/server";
import { db } from "@/db";
import { appointments, testimonials, opdSchedules, faqs } from "@/db/schema";
import { initialTestimonials, initialOpdSchedules, initialFaqs } from "@/db/seed-data";

export async function GET() {
  try {
    // Seed OPD
    const existingOpd = await db.select().from(opdSchedules);
    if (existingOpd.length === 0) {
      await db.insert(opdSchedules).values(initialOpdSchedules);
    }

    // Seed Testimonials
    const existingTestimonials = await db.select().from(testimonials);
    if (existingTestimonials.length === 0) {
      await db.insert(testimonials).values(initialTestimonials);
    }

    // Seed FAQs
    const existingFaqs = await db.select().from(faqs);
    if (existingFaqs.length === 0) {
      await db.insert(faqs).values(initialFaqs);
    }

    // Seed Sample Appointments
    const existingAppts = await db.select().from(appointments);
    if (existingAppts.length === 0) {
      await db.insert(appointments).values([
        {
          patientName: "Dr. Alok Verma",
          phone: "+91 98112 34567",
          email: "alok.v@example.com",
          location: "Fortis Escorts - Okhla Road",
          procedureInterest: "Robotic Knee Replacement (TKA)",
          preferredDate: "2026-04-10",
          preferredTime: "11:00 AM",
          painLevel: 8,
          notes: "Stage 4 osteoarthritis bilateral knee. Seeking US fellowship precision robotic alignment.",
          status: "confirmed",
          isEmergency: false,
        },
        {
          patientName: "Sunita Khandelwal",
          phone: "+91 99100 87654",
          email: "sunita.k@example.com",
          location: "Fortis Escorts - Okhla Road",
          procedureInterest: "Arthroscopic ACL & Meniscus Repair",
          preferredDate: "2026-04-12",
          preferredTime: "01:00 PM",
          painLevel: 7,
          notes: "Twisted knee during badminton. MRI report shows complete ACL tear.",
          status: "confirmed",
          isEmergency: false,
        },
      ]);
    }

    return NextResponse.json({
      success: true,
      message: "Database successfully seeded with clinical data for Dr. Sahil Sohi's practice!",
    });
  } catch (error) {
    console.error("Error seeding database:", error);
    return NextResponse.json({ success: false, error: "Failed to seed database" }, { status: 500 });
  }
}
