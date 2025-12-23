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
