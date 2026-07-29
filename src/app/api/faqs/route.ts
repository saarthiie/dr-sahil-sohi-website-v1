import { NextResponse } from "next/server";
import { db } from "@/db";
import { faqs } from "@/db/schema";
import { asc } from "drizzle-orm";
import { initialFaqs } from "@/db/seed-data";

export async function GET() {
  try {
    let list = await db.select().from(faqs).orderBy(asc(faqs.sortOrder));
    if (list.length === 0) {
      await db.insert(faqs).values(initialFaqs);
      list = await db.select().from(faqs).orderBy(asc(faqs.sortOrder));
    }
    return NextResponse.json({ success: true, data: list });
  } catch (error) {
    console.error("Error fetching FAQs, returning seed fallback:", error);
    return NextResponse.json({ success: true, data: initialFaqs });
  }
}
