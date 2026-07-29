import { NextResponse } from "next/server";
import { db } from "@/db";
import { appointments } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const list = await db.select().from(appointments).orderBy(desc(appointments.createdAt));
    return NextResponse.json({ success: true, data: list });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch appointments" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      patientName,
      phone,
      email,
      location,
      procedureInterest,
      preferredDate,
      preferredTime,
      painLevel = 5,
      notes = "",
      isEmergency = false,
    } = body;

    if (!patientName || !phone || !location || !procedureInterest || !preferredDate || !preferredTime) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required appointment fields." },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(appointments)
      .values({
        patientName,
        phone,
        email: email || null,
        location,
        procedureInterest,
        preferredDate,
        preferredTime,
        painLevel: Number(painLevel),
        notes: notes || null,
        status: "confirmed",
        isEmergency: Boolean(isEmergency),
      })
      .returning();

    return NextResponse.json({ success: true, data: created, message: "Appointment confirmed successfully!" });
  } catch (error) {
    console.error("Error booking appointment:", error);
    return NextResponse.json(
      { success: false, error: "Failed to confirm appointment. Please try again or call our hotline." },
      { status: 500 }
    );
  }
}
