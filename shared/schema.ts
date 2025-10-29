import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  xp: integer("xp").notNull().default(0),
  level: integer("level").notNull().default(1),
  streak: integer("streak").notNull().default(0),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export interface Lesson {
  id: string;
  titleAr: string;
  titleEn: string;
  category: string;
  icon: string;
  xp: number;
  questionsCount: number;
  completed: boolean;
  locked: boolean;
  progress: number;
}

export interface Question {
  id: string;
  lessonId: string;
  type: 'multiple-choice' | 'true-false' | 'fill-blank';
  questionText: string;
  options?: string[];
  correctAnswer: string;
  explanationAr: string;
  explanationEn: string;
}

export interface UserProgress {
  userId: string;
  lessonId: string;
  completed: boolean;
  score: number;
  attempts: number;
}
