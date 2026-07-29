import { NextResponse } from "next/server";
import { db } from "@/db";
import { opdSchedules } from "@/db/schema";
import { initialOpdSchedules } from "@/db/seed-data";

export async function GET() {
  try {
    let list = await db.select().from(opdSchedules);
    if (list.length === 0) {
      await db.insert(opdSchedules).values(initialOpdSchedules);
      list = await db.select().from(opdSchedules);
    }
    return NextResponse.json({ success: true, data: list });
  } catch (error) {
    console.error("Error fetching OPD schedules, returning seed fallback:", error);
    return NextResponse.json({ success: true, data: initialOpdSchedules });
  }
}
