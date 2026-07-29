import { NextResponse } from "next/server";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { desc } from "drizzle-orm";
import { initialTestimonials } from "@/db/seed-data";

export async function GET() {
  try {
    let list = await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
    if (list.length === 0) {
      // Auto seed if empty
      await db.insert(testimonials).values(initialTestimonials);
      list = await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
    }
    return NextResponse.json({ success: true, data: list });
  } catch (error) {
    console.error("Error fetching testimonials, returning seed fallback:", error);
    return NextResponse.json({ success: true, data: initialTestimonials });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      patientName,
      age,
      location,
      procedure,
      rating = 5,
      title,
      review,
      recoveryTime = "Rapid Recovery",
      beforeAfterSummary = "",
    } = body;

    if (!patientName || !age || !location || !procedure || !title || !review) {
      return NextResponse.json(
        { success: false, error: "Please provide all required review fields." },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(testimonials)
      .values({
        patientName,
        age: Number(age),
        location,
        procedure,
        rating: Number(rating),
        title,
        review,
        recoveryTime,
        beforeAfterSummary,
        isVerified: true,
        featured: true,
      })
      .returning();

    return NextResponse.json({ success: true, data: created, message: "Thank you for sharing your recovery story!" });
  } catch (error) {
    console.error("Error submitting review:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit review. Please try again later." },
      { status: 500 }
    );
  }
}
