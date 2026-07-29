import { pgTable, serial, text, timestamp, integer, boolean, varchar } from "drizzle-orm/pg-core";

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  patientName: varchar("patient_name", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }).notNull(),
  email: varchar("email", { length: 255 }),
  location: varchar("location", { length: 255 }).notNull(), // Fortis Escorts - Okhla Road
  procedureInterest: varchar("procedure_interest", { length: 255 }).notNull(), // Robotic Knee, Hip Replacement, Arthroscopy, Spine, Trauma, General
  preferredDate: varchar("preferred_date", { length: 50 }).notNull(),
  preferredTime: varchar("preferred_time", { length: 50 }).notNull(),
  painLevel: integer("pain_level").default(5),
  notes: text("notes"),
  status: varchar("status", { length: 50 }).default("confirmed"), // confirmed, pending, completed, cancelled
  isEmergency: boolean("is_emergency").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  patientName: varchar("patient_name", { length: 255 }).notNull(),
  age: integer("age").notNull(),
  location: varchar("location", { length: 100 }).notNull(),
  procedure: varchar("procedure", { length: 255 }).notNull(), // Robotic TKA, Total Hip Arthroplasty, ACL Reconstruction, Lumbar Spine Fixation
  rating: integer("rating").default(5).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  review: text("review").notNull(),
  recoveryTime: varchar("recovery_time", { length: 100 }), // e.g., "Walking on Day 1", "Back to Cricket in 4 Months"
  beforeAfterSummary: text("before_after_summary"),
  isVerified: boolean("is_verified").default(true),
  featured: boolean("featured").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const contactInquiries = pgTable("contact_inquiries", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }).notNull(),
  email: varchar("email", { length: 255 }),
  subject: varchar("subject", { length: 255 }).notNull(),
  message: text("message").notNull(),
  inquiryType: varchar("inquiry_type", { length: 50 }).default("general"), // general, second_opinion, whatsapp_callback, insurance
  status: varchar("status", { length: 50 }).default("new"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const opdSchedules = pgTable("opd_schedules", {
  id: serial("id").primaryKey(),
  hospitalName: varchar("hospital_name", { length: 255 }).notNull(),
  address: text("address").notNull(),
  days: varchar("days", { length: 255 }).notNull(),
  timings: varchar("timings", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }).notNull(),
  googleMapsUrl: text("google_maps_url"),
  isActive: boolean("is_active").default(true),
});

export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  category: varchar("category", { length: 100 }).notNull(), // Robotic Surgery, Hip & Spine, Arthroscopy, Recovery & Insurance
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  helpfulCount: integer("helpful_count").default(12),
  sortOrder: integer("sort_order").default(1),
});
