import { users, inquiries, blogs, cities, teachers, students, classSchedules, type User, type InsertUser, type Inquiry, type InsertInquiry, type Blog, type InsertBlog, type City, type InsertCity, type Teacher, type InsertTeacher, type Student, type InsertStudent, type ClassSchedule, type InsertClassSchedule } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Inquiries
  getInquiries(): Promise<Inquiry[]>;
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  updateInquiry(id: number, updates: Partial<InsertInquiry>): Promise<Inquiry>;
  deleteInquiry(id: number): Promise<void>;

  // Blogs
  getBlogs(): Promise<Blog[]>;
  getBlogBySlug(slug: string): Promise<Blog | undefined>;
  createBlog(blog: InsertBlog): Promise<Blog>;
  updateBlog(id: number, updates: Partial<InsertBlog>): Promise<Blog>;
  deleteBlog(id: number): Promise<void>;

  // Cities
  getCities(): Promise<City[]>;
  getCityBySlug(slug: string): Promise<City | undefined>;
  createCity(city: InsertCity): Promise<City>;
  updateCity(id: number, updates: Partial<InsertCity>): Promise<City>;
  deleteCity(id: number): Promise<void>;

  // Teachers
  getTeachers(): Promise<Teacher[]>;
  getTeacherById(id: number): Promise<Teacher | undefined>;
  createTeacher(teacher: InsertTeacher): Promise<Teacher>;
  updateTeacher(id: number, updates: Partial<InsertTeacher>): Promise<Teacher>;

  // Students
  getStudentByEmail(email: string): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  getStudentById(id: number): Promise<Student | undefined>;

  // Class Schedules
  getClassSchedules(): Promise<ClassSchedule[]>;
  getClassSchedulesByTeacher(teacherId: number): Promise<ClassSchedule[]>;
  createClassSchedule(schedule: InsertClassSchedule): Promise<ClassSchedule>;
  updateClassSchedule(id: number, updates: Partial<InsertClassSchedule>): Promise<ClassSchedule>;

  sessionStore: session.SessionStore;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.SessionStore;

  constructor() {
    this.sessionStore = new PostgresSessionStore({
      pool,
      createTableIfMissing: true,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Inquiries
  async getInquiries(): Promise<Inquiry[]> {
    return await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
  }

  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const [inquiry] = await db.insert(inquiries).values(insertInquiry).returning();
    return inquiry;
  }

  async updateInquiry(id: number, updates: Partial<InsertInquiry>): Promise<Inquiry> {
    const [inquiry] = await db.update(inquiries).set(updates).where(eq(inquiries.id, id)).returning();
    return inquiry;
  }

  async deleteInquiry(id: number): Promise<void> {
    await db.delete(inquiries).where(eq(inquiries.id, id));
  }

  // Blogs
  async getBlogs(): Promise<Blog[]> {
    return await db.select().from(blogs).orderBy(desc(blogs.createdAt));
  }

  async getBlogBySlug(slug: string): Promise<Blog | undefined> {
    const [blog] = await db.select().from(blogs).where(eq(blogs.slug, slug));
    return blog || undefined;
  }

  async createBlog(insertBlog: InsertBlog): Promise<Blog> {
    const [blog] = await db.insert(blogs).values(insertBlog).returning();
    return blog;
  }

  async updateBlog(id: number, updates: Partial<InsertBlog>): Promise<Blog> {
    const [blog] = await db.update(blogs).set(updates).where(eq(blogs.id, id)).returning();
    return blog;
  }

  async deleteBlog(id: number): Promise<void> {
    await db.delete(blogs).where(eq(blogs.id, id));
  }

  // Cities
  async getCities(): Promise<City[]> {
    return await db.select().from(cities);
  }

  async getCityBySlug(slug: string): Promise<City | undefined> {
    const [city] = await db.select().from(cities).where(eq(cities.slug, slug));
    return city || undefined;
  }

  async createCity(insertCity: InsertCity): Promise<City> {
    const [city] = await db.insert(cities).values(insertCity).returning();
    return city;
  }

  async updateCity(id: number, updates: Partial<InsertCity>): Promise<City> {
    const [city] = await db.update(cities).set(updates).where(eq(cities.id, id)).returning();
    return city;
  }

  async deleteCity(id: number): Promise<void> {
    await db.delete(cities).where(eq(cities.id, id));
  }

  // Teachers
  async getTeachers(): Promise<Teacher[]> {
    return await db.select().from(teachers);
  }

  async getTeacherById(id: number): Promise<Teacher | undefined> {
    const [teacher] = await db.select().from(teachers).where(eq(teachers.id, id));
    return teacher || undefined;
  }

  async createTeacher(insertTeacher: InsertTeacher): Promise<Teacher> {
    const [teacher] = await db.insert(teachers).values(insertTeacher).returning();
    return teacher;
  }

  async updateTeacher(id: number, updates: Partial<InsertTeacher>): Promise<Teacher> {
    const [teacher] = await db.update(teachers).set(updates).where(eq(teachers.id, id)).returning();
    return teacher;
  }

  // Students
  async getStudentByEmail(email: string): Promise<Student | undefined> {
    const [student] = await db.select().from(students).where(eq(students.email, email));
    return student || undefined;
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const [student] = await db.insert(students).values(insertStudent).returning();
    return student;
  }

  async getStudentById(id: number): Promise<Student | undefined> {
    const [student] = await db.select().from(students).where(eq(students.id, id));
    return student || undefined;
  }

  // Class Schedules
  async getClassSchedules(): Promise<ClassSchedule[]> {
    return await db.select().from(classSchedules).orderBy(desc(classSchedules.date));
  }

  async getClassSchedulesByTeacher(teacherId: number): Promise<ClassSchedule[]> {
    return await db.select().from(classSchedules).where(eq(classSchedules.teacherId, teacherId)).orderBy(desc(classSchedules.date));
  }

  async createClassSchedule(insertSchedule: InsertClassSchedule): Promise<ClassSchedule> {
    const [schedule] = await db.insert(classSchedules).values(insertSchedule).returning();
    return schedule;
  }

  async updateClassSchedule(id: number, updates: Partial<InsertClassSchedule>): Promise<ClassSchedule> {
    const [schedule] = await db.update(classSchedules).set(updates).where(eq(classSchedules.id, id)).returning();
    return schedule;
  }
}

export const storage = new DatabaseStorage();
