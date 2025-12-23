import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, hashPassword } from "./auth";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  setupAuth(app);

  // === Inquiries ===
  app.get(api.inquiries.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const inquiries = await storage.getInquiries();
    res.json(inquiries);
  });

  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.patch(api.inquiries.update.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const id = parseInt(req.params.id);
    const input = api.inquiries.update.input.parse(req.body);
    const inquiry = await storage.updateInquiry(id, input);
    res.json(inquiry);
  });

  app.delete(api.inquiries.delete.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const id = parseInt(req.params.id);
    await storage.deleteInquiry(id);
    res.sendStatus(204);
  });

  // === Blogs ===
  app.get(api.blogs.list.path, async (req, res) => {
    const blogs = await storage.getBlogs();
    res.json(blogs);
  });

  app.get(api.blogs.get.path, async (req, res) => {
    const blog = await storage.getBlogBySlug(req.params.slug);
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json(blog);
  });

  app.post(api.blogs.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    try {
      const input = api.blogs.create.input.parse(req.body);
      const blog = await storage.createBlog(input);
      res.status(201).json(blog);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.patch(api.blogs.update.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const id = parseInt(req.params.id);
    const input = api.blogs.update.input.parse(req.body);
    const blog = await storage.updateBlog(id, input);
    res.json(blog);
  });

  app.delete(api.blogs.delete.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const id = parseInt(req.params.id);
    await storage.deleteBlog(id);
    res.sendStatus(204);
  });

  // === Cities ===
  app.get(api.cities.list.path, async (req, res) => {
    const cities = await storage.getCities();
    res.json(cities);
  });

  app.get(api.cities.get.path, async (req, res) => {
    const city = await storage.getCityBySlug(req.params.slug);
    if (!city) return res.status(404).json({ message: "City not found" });
    res.json(city);
  });

  app.post(api.cities.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    try {
      const input = api.cities.create.input.parse(req.body);
      const city = await storage.createCity(input);
      res.status(201).json(city);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.patch(api.cities.update.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const id = parseInt(req.params.id);
    const input = api.cities.update.input.parse(req.body);
    const city = await storage.updateCity(id, input);
    res.json(city);
  });

  app.delete(api.cities.delete.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const id = parseInt(req.params.id);
    await storage.deleteCity(id);
    res.sendStatus(204);
  });

  // === Teachers ===
  app.get("/api/teachers", async (req, res) => {
    const teachers = await storage.getTeachers();
    res.json(teachers);
  });

  // === Students ===
  app.post("/api/student-login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const student = await storage.getStudentByEmail(email);
      if (student && student.password === password) {
        res.json({ success: true, student: { id: student.id, name: student.name, email: student.email } });
      } else {
        res.status(401).json({ message: "Invalid credentials" });
      }
    } catch (err) {
      res.status(500).json({ message: "Error logging in" });
    }
  });

  app.post("/api/student-signup", async (req, res) => {
    try {
      const { email, password, name, age, parentEmail } = req.body;
      const existingStudent = await storage.getStudentByEmail(email);
      if (existingStudent) {
        return res.status(400).json({ message: "Email already registered" });
      }
      const student = await storage.createStudent({
        email,
        password,
        name,
        age,
        parentEmail,
      });
      res.status(201).json({ success: true, student });
    } catch (err) {
      res.status(500).json({ message: "Error creating account" });
    }
  });

  // === Class Scheduling ===
  app.get("/api/class-schedules", async (req, res) => {
    const schedules = await storage.getClassSchedules();
    res.json(schedules);
  });

  app.post("/api/schedule-class", async (req, res) => {
    try {
      const { date, time, duration, course, name, email } = req.body;
      const schedule = await storage.createClassSchedule({
        teacherId: 1, // Default to first teacher
        date,
        time,
        duration,
        course,
      });
      res.status(201).json({ success: true, schedule });
    } catch (err) {
      res.status(500).json({ message: "Error scheduling class" });
    }
  });

  // Seed Data (Admin user)
  const existingUser = await storage.getUserByUsername("sameerliaqat81@gmail.com");
  if (!existingUser) {
    const hashedPassword = await hashPassword("@@@@Sameer12345");
    await storage.createUser({
      username: "sameerliaqat81@gmail.com",
      password: hashedPassword,
      role: "admin",
    });
  }

  // Seed Teachers (optional - tables created via Drizzle migration)
  // To enable: run `npm run db:push` to create the tables
  try {
    const existingTeachers = await storage.getTeachers();
    if (existingTeachers.length === 0) {
      await storage.createTeacher({
        name: "Ustaz Muhammad Ali",
        email: "muhammadali@qurannoor.com",
        specialization: "Tajweed & Quran Recitation",
        experience: 15,
        certification: "Al-Azhar University, Cairo",
      });
    }
  } catch (err) {
    // Tables don't exist yet - that's okay
  }

  const cities = await storage.getCities();
  if (cities.length === 0) {
    await storage.createCity({
      name: "Karachi",
      slug: "karachi",
      content: "Online Quran teaching in Karachi with qualified tutors.",
      isActive: true,
      metaTitle: "Online Quran Classes in Karachi",
      metaDescription: "Learn Quran online in Karachi with expert teachers."
    });
    await storage.createCity({
      name: "Lahore",
      slug: "lahore",
      content: "Best Online Quran Academy in Lahore.",
      isActive: true,
      metaTitle: "Online Quran Classes in Lahore",
      metaDescription: "Learn Quran online in Lahore."
    });
    await storage.createCity({
      name: "Islamabad",
      slug: "islamabad",
      content: "Online Quran Tutors in Islamabad.",
      isActive: true,
      metaTitle: "Online Quran Classes in Islamabad",
      metaDescription: "Learn Quran online in Islamabad."
    });
  }

  return httpServer;
}
