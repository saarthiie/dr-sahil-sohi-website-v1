import { NextResponse } from "next/server";
import { db } from "@/db";
import { faqs } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({ success: false, error: "FAQ ID required" }, { status: 400 });
    }
    const [updated] = await db
      .update(faqs)
      .set({ helpfulCount: sql`${faqs.helpfulCount} + 1` })
      .where(eq(faqs.id, Number(id)))
      .returning();

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Error updating FAQ vote:", error);
    return NextResponse.json({ success: false, error: "Failed to vote" }, { status: 500 });
  }
}
