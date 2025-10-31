import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/lessons", async (req, res) => {
    try {
      const lessons = await storage.getAllLessons();
      res.json(lessons);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch lessons" });
    }
  });

  app.get("/api/lessons/:id", async (req, res) => {
    try {
      const lesson = await storage.getLessonById(req.params.id);
      if (!lesson) {
        return res.status(404).json({ error: "Lesson not found" });
      }
      res.json(lesson);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch lesson" });
    }
  });

  app.get("/api/lessons/:id/questions", async (req, res) => {
    try {
      const questions = await storage.getQuestionsByLessonId(req.params.id);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch questions" });
    }
  });

  const updateProgressSchema = z.object({
    userId: z.string(),
    lessonId: z.string(),
    completed: z.boolean(),
    score: z.number().min(0).max(100),
    attempts: z.number().min(1),
  });

  app.post("/api/progress", async (req, res) => {
    try {
      const progress = updateProgressSchema.parse(req.body);
      await storage.updateLessonProgress(progress);
      
      const lesson = await storage.getLessonById(progress.lessonId);
      if (lesson && progress.completed) {
        const xpEarned = Math.round((progress.score / 100) * lesson.xp);
        res.json({ 
          success: true, 
          xpEarned,
          lessonCompleted: true,
        });
      } else {
        res.json({ success: true });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid progress data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update progress" });
    }
  });

  app.get("/api/progress/:userId/:lessonId", async (req, res) => {
    try {
      const progress = await storage.getUserProgress(req.params.userId, req.params.lessonId);
      res.json(progress || null);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch progress" });
    }
  });

  const updateUserSchema = z.object({
    userId: z.string(),
    xp: z.number().min(0),
    level: z.number().min(1),
    streak: z.number().min(0),
  });

  app.post("/api/user/progress", async (req, res) => {
    try {
      const data = updateUserSchema.parse(req.body);
      await storage.updateUserProgress(data.userId, data.xp, data.level, data.streak);
      res.json({ success: true });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid user data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update user progress" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
