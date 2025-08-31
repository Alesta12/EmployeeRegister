import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const employees = pgTable("employees", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  phoneNumber: text("phone_number").notNull(),
  isVerified: varchar("is_verified").default("false"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertEmployeeSchema = createInsertSchema(employees).pick({
  name: true,
  email: true,
  phoneNumber: true,
}).extend({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z.string().email("Please enter a valid email address"),
  phoneNumber: z.string().min(8, "Phone number must be at least 8 characters long"),
});

export const otpVerificationSchema = z.object({
  otp: z.string().length(6, "OTP must be exactly 6 characters").regex(/^[A-Za-z0-9]{6}$/, "OTP must contain only letters and numbers"),
  email: z.string().email("Please enter a valid email address"),
});

export type InsertEmployee = z.infer<typeof insertEmployeeSchema>;
export type Employee = typeof employees.$inferSelect;
export type OTPVerification = z.infer<typeof otpVerificationSchema>;
