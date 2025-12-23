import { sql } from "drizzle-orm";
import { pgTable, text, serial, integer, boolean, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === USERS (Admin) ===
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").default("admin").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });

// === INQUIRIES ===
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  parentName: text("parent_name").notNull(),
  childName: text("child_name").notNull(),
  childAge: integer("child_age").notNull(),
  city: text("city").notNull(),
  whatsapp: text("whatsapp").notNull(),
  email: text("email"),
  course: text("course").notNull(),
  message: text("message"),
  status: text("status").default("new").notNull(), // new, contacted, enrolled
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertInquirySchema = createInsertSchema(inquiries).omit({ id: true, createdAt: true });

// === BLOGS ===
export const blogs = pgTable("blogs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  content: text("content").notNull(),
  metaTitle: text("meta_title"),
  metaDescription: text("meta_description"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertBlogSchema = createInsertSchema(blogs).omit({ id: true, createdAt: true });

// === CITIES (SEO Pages) ===
export const cities = pgTable("cities", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  content: text("content"), // SEO text
  isActive: boolean("is_active").default(true),
  metaTitle: text("meta_title"),
  metaDescription: text("meta_description"),
});

export const insertCitySchema = createInsertSchema(cities).omit({ id: true });

// === TEACHERS ===
export const teachers = pgTable("teachers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  specialization: text("specialization").notNull(), // Noorani Qaida, Tajweed, Hifz, etc.
  bio: text("bio"),
  image: text("image"),
  experience: integer("experience").notNull(), // years
  certification: text("certification"),
  availability: text("availability").default("available").notNull(),
  rating: integer("rating").default(5),
});

export const insertTeacherSchema = createInsertSchema(teachers).omit({ id: true });

// === STUDENTS ===
export const students = pgTable("students", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  age: integer("age"),
  course: text("course"), // enrolled course
  parentEmail: text("parent_email"),
  status: text("status").default("active").notNull(),
  enrolledAt: timestamp("enrolled_at").defaultNow(),
});

export const insertStudentSchema = createInsertSchema(students).omit({ id: true, enrolledAt: true });

// === CLASS SCHEDULES ===
export const classSchedules = pgTable("class_schedules", {
  id: serial("id").primaryKey(),
  teacherId: integer("teacher_id").notNull(),
  studentId: integer("student_id"),
  date: varchar("date").notNull(),
  time: varchar("time").notNull(),
  duration: integer("duration").notNull(), // minutes
  course: text("course").notNull(),
  status: text("status").default("scheduled").notNull(), // scheduled, completed, cancelled
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertClassScheduleSchema = createInsertSchema(classSchedules).omit({ id: true, createdAt: true });

// === TYPES ===
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;

export type Blog = typeof blogs.$inferSelect;
export type InsertBlog = z.infer<typeof insertBlogSchema>;

export type City = typeof cities.$inferSelect;
export type InsertCity = z.infer<typeof insertCitySchema>;

export type Teacher = typeof teachers.$inferSelect;
export type InsertTeacher = z.infer<typeof insertTeacherSchema>;

export type Student = typeof students.$inferSelect;
export type InsertStudent = z.infer<typeof insertStudentSchema>;

export type ClassSchedule = typeof classSchedules.$inferSelect;
export type InsertClassSchedule = z.infer<typeof insertClassScheduleSchema>;
