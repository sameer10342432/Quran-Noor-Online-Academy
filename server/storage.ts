import { users, inquiries, blogs, cities, teachers, students, classSchedules, type User, type InsertUser, type Inquiry, type InsertInquiry, type Blog, type InsertBlog, type City, type InsertCity, type Teacher, type InsertTeacher, type Student, type InsertStudent, type ClassSchedule, type InsertClassSchedule } from "@shared/schema";
import { db, pool } from "./db";
import { eq, desc } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import createMemoryStore from "memorystore";

const PostgresSessionStore = connectPg(session);
const MemoryStore = createMemoryStore(session);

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
      pool: pool!,
      createTableIfMissing: true,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db!.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db!.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db!.insert(users).values(insertUser).returning();
    return user;
  }

  // Inquiries
  async getInquiries(): Promise<Inquiry[]> {
    return await db!.select().from(inquiries).orderBy(desc(inquiries.createdAt));
  }

  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const [inquiry] = await db!.insert(inquiries).values(insertInquiry).returning();
    return inquiry;
  }

  async updateInquiry(id: number, updates: Partial<InsertInquiry>): Promise<Inquiry> {
    const [inquiry] = await db!.update(inquiries).set(updates).where(eq(inquiries.id, id)).returning();
    return inquiry;
  }

  async deleteInquiry(id: number): Promise<void> {
    await db!.delete(inquiries).where(eq(inquiries.id, id));
  }

  // Blogs
  async getBlogs(): Promise<Blog[]> {
    return await db!.select().from(blogs).orderBy(desc(blogs.createdAt));
  }

  async getBlogBySlug(slug: string): Promise<Blog | undefined> {
    const [blog] = await db!.select().from(blogs).where(eq(blogs.slug, slug));
    return blog || undefined;
  }

  async createBlog(insertBlog: InsertBlog): Promise<Blog> {
    const [blog] = await db!.insert(blogs).values(insertBlog).returning();
    return blog;
  }

  async updateBlog(id: number, updates: Partial<InsertBlog>): Promise<Blog> {
    const [blog] = await db!.update(blogs).set(updates).where(eq(blogs.id, id)).returning();
    return blog;
  }

  async deleteBlog(id: number): Promise<void> {
    await db!.delete(blogs).where(eq(blogs.id, id));
  }

  // Cities
  async getCities(): Promise<City[]> {
    return await db!.select().from(cities);
  }

  async getCityBySlug(slug: string): Promise<City | undefined> {
    const [city] = await db!.select().from(cities).where(eq(cities.slug, slug));
    return city || undefined;
  }

  async createCity(insertCity: InsertCity): Promise<City> {
    const [city] = await db!.insert(cities).values(insertCity).returning();
    return city;
  }

  async updateCity(id: number, updates: Partial<InsertCity>): Promise<City> {
    const [city] = await db!.update(cities).set(updates).where(eq(cities.id, id)).returning();
    return city;
  }

  async deleteCity(id: number): Promise<void> {
    await db!.delete(cities).where(eq(cities.id, id));
  }

  // Teachers
  async getTeachers(): Promise<Teacher[]> {
    return await db!.select().from(teachers);
  }

  async getTeacherById(id: number): Promise<Teacher | undefined> {
    const [teacher] = await db!.select().from(teachers).where(eq(teachers.id, id));
    return teacher || undefined;
  }

  async createTeacher(insertTeacher: InsertTeacher): Promise<Teacher> {
    const [teacher] = await db!.insert(teachers).values(insertTeacher).returning();
    return teacher;
  }

  async updateTeacher(id: number, updates: Partial<InsertTeacher>): Promise<Teacher> {
    const [teacher] = await db!.update(teachers).set(updates).where(eq(teachers.id, id)).returning();
    return teacher;
  }

  // Students
  async getStudentByEmail(email: string): Promise<Student | undefined> {
    const [student] = await db!.select().from(students).where(eq(students.email, email));
    return student || undefined;
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const [student] = await db!.insert(students).values(insertStudent).returning();
    return student;
  }

  async getStudentById(id: number): Promise<Student | undefined> {
    const [student] = await db!.select().from(students).where(eq(students.id, id));
    return student || undefined;
  }

  // Class Schedules
  async getClassSchedules(): Promise<ClassSchedule[]> {
    return await db!.select().from(classSchedules).orderBy(desc(classSchedules.date));
  }

  async getClassSchedulesByTeacher(teacherId: number): Promise<ClassSchedule[]> {
    return await db!.select().from(classSchedules).where(eq(classSchedules.teacherId, teacherId)).orderBy(desc(classSchedules.date));
  }

  async createClassSchedule(insertSchedule: InsertClassSchedule): Promise<ClassSchedule> {
    const [schedule] = await db!.insert(classSchedules).values(insertSchedule).returning();
    return schedule;
  }

  async updateClassSchedule(id: number, updates: Partial<InsertClassSchedule>): Promise<ClassSchedule> {
    const [schedule] = await db!.update(classSchedules).set(updates).where(eq(classSchedules.id, id)).returning();
    return schedule;
  }
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private inquiries: Map<number, Inquiry>;
  private blogs: Map<number, Blog>;
  private cities: Map<number, City>;
  private teachers: Map<number, Teacher>;
  private students: Map<number, Student>;
  private classSchedules: Map<number, ClassSchedule>;
  sessionStore: session.SessionStore;
  private currentId: number;

  constructor() {
    this.users = new Map();
    this.inquiries = new Map();
    this.blogs = new Map();
    this.cities = new Map();
    this.teachers = new Map();
    this.students = new Map();
    this.classSchedules = new Map();
    this.currentId = 1;
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000,
    });
  }

  private getId(): number {
    return this.currentId++;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.getId();
    const user: User = { ...insertUser, id, role: insertUser.role ?? "admin" };
    this.users.set(id, user);
    return user;
  }

  async getInquiries(): Promise<Inquiry[]> {
    return Array.from(this.inquiries.values()).sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  }

  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const id = this.getId();
    const inquiry: Inquiry = {
      ...insertInquiry,
      id,
      createdAt: new Date(),
      status: insertInquiry.status ?? "new",
      email: insertInquiry.email ?? null,
      message: insertInquiry.message ?? null
    };
    this.inquiries.set(id, inquiry);
    return inquiry;
  }

  async updateInquiry(id: number, updates: Partial<InsertInquiry>): Promise<Inquiry> {
    const existing = this.inquiries.get(id);
    if (!existing) throw new Error("Inquiry not found");
    const updated = { ...existing, ...updates };
    this.inquiries.set(id, updated);
    return updated;
  }

  async deleteInquiry(id: number): Promise<void> {
    this.inquiries.delete(id);
  }

  async getBlogs(): Promise<Blog[]> {
    return Array.from(this.blogs.values()).sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  }

  async getBlogBySlug(slug: string): Promise<Blog | undefined> {
    return Array.from(this.blogs.values()).find(b => b.slug === slug);
  }

  async createBlog(insertBlog: InsertBlog): Promise<Blog> {
    const id = this.getId();
    const blog: Blog = {
      ...insertBlog,
      id,
      createdAt: new Date(),
      metaTitle: insertBlog.metaTitle ?? null,
      metaDescription: insertBlog.metaDescription ?? null
    };
    this.blogs.set(id, blog);
    return blog;
  }

  async updateBlog(id: number, updates: Partial<InsertBlog>): Promise<Blog> {
    const existing = this.blogs.get(id);
    if (!existing) throw new Error("Blog not found");
    const updated = { ...existing, ...updates };
    this.blogs.set(id, updated);
    return updated;
  }

  async deleteBlog(id: number): Promise<void> {
    this.blogs.delete(id);
  }

  async getCities(): Promise<City[]> {
    return Array.from(this.cities.values());
  }

  async getCityBySlug(slug: string): Promise<City | undefined> {
    return Array.from(this.cities.values()).find(c => c.slug === slug);
  }

  async createCity(insertCity: InsertCity): Promise<City> {
    const id = this.getId();
    const city: City = {
      ...insertCity,
      id,
      content: insertCity.content ?? null,
      metaTitle: insertCity.metaTitle ?? null,
      metaDescription: insertCity.metaDescription ?? null,
      isActive: insertCity.isActive ?? true
    };
    this.cities.set(id, city);
    return city;
  }

  async updateCity(id: number, updates: Partial<InsertCity>): Promise<City> {
    const existing = this.cities.get(id);
    if (!existing) throw new Error("City not found");
    const updated = { ...existing, ...updates };
    this.cities.set(id, updated);
    return updated;
  }

  async deleteCity(id: number): Promise<void> {
    this.cities.delete(id);
  }

  async getTeachers(): Promise<Teacher[]> {
    return Array.from(this.teachers.values());
  }

  async getTeacherById(id: number): Promise<Teacher | undefined> {
    return this.teachers.get(id);
  }

  async createTeacher(insertTeacher: InsertTeacher): Promise<Teacher> {
    const id = this.getId();
    const teacher: Teacher = {
      ...insertTeacher,
      id,
      bio: insertTeacher.bio ?? null,
      image: insertTeacher.image ?? null,
      certification: insertTeacher.certification ?? null,
      availability: insertTeacher.availability ?? "available",
      rating: insertTeacher.rating ?? 5
    };
    this.teachers.set(id, teacher);
    return teacher;
  }

  async updateTeacher(id: number, updates: Partial<InsertTeacher>): Promise<Teacher> {
    const existing = this.teachers.get(id);
    if (!existing) throw new Error("Teacher not found");
    const updated = { ...existing, ...updates };
    this.teachers.set(id, updated);
    return updated;
  }

  async getStudentByEmail(email: string): Promise<Student | undefined> {
    return Array.from(this.students.values()).find(s => s.email === email);
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const id = this.getId();
    const student: Student = {
      ...insertStudent,
      id,
      age: insertStudent.age ?? null,
      course: insertStudent.course ?? null,
      parentEmail: insertStudent.parentEmail ?? null,
      status: insertStudent.status ?? "active",
      enrolledAt: new Date()
    };
    this.students.set(id, student);
    return student;
  }

  async getStudentById(id: number): Promise<Student | undefined> {
    return this.students.get(id);
  }

  async getClassSchedules(): Promise<ClassSchedule[]> {
    return Array.from(this.classSchedules.values());
  }

  async getClassSchedulesByTeacher(teacherId: number): Promise<ClassSchedule[]> {
    return Array.from(this.classSchedules.values())
      .filter(s => s.teacherId === teacherId);
  }

  async createClassSchedule(insertSchedule: InsertClassSchedule): Promise<ClassSchedule> {
    const id = this.getId();
    const schedule: ClassSchedule = {
      ...insertSchedule,
      id,
      studentId: insertSchedule.studentId ?? null,
      status: insertSchedule.status ?? "scheduled",
      createdAt: new Date()
    };
    this.classSchedules.set(id, schedule);
    return schedule;
  }

  async updateClassSchedule(id: number, updates: Partial<InsertClassSchedule>): Promise<ClassSchedule> {
    const existing = this.classSchedules.get(id);
    if (!existing) throw new Error("Schedule not found");
    const updated = { ...existing, ...updates };
    this.classSchedules.set(id, updated);
    return updated;
  }
}

export const storage = pool ? new DatabaseStorage() : new MemStorage();
