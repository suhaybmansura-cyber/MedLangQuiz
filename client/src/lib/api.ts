import type { Lesson, Question, UserProgress } from "@shared/schema";

export async function fetchLessons(): Promise<Lesson[]> {
  const response = await fetch('/api/lessons');
  if (!response.ok) throw new Error('Failed to fetch lessons');
  return response.json();
}

export async function fetchLessonById(id: string): Promise<Lesson> {
  const response = await fetch(`/api/lessons/${id}`);
  if (!response.ok) throw new Error('Failed to fetch lesson');
  return response.json();
}

export async function fetchQuestionsByLessonId(lessonId: string): Promise<Question[]> {
  const response = await fetch(`/api/lessons/${lessonId}/questions`);
  if (!response.ok) throw new Error('Failed to fetch questions');
  return response.json();
}

export async function updateLessonProgress(progress: UserProgress): Promise<{ success: boolean; xpEarned?: number; lessonCompleted?: boolean }> {
  const response = await fetch('/api/progress', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(progress),
  });
  if (!response.ok) throw new Error('Failed to update progress');
  return response.json();
}

export async function updateUserProgress(userId: string, xp: number, level: number, streak: number): Promise<void> {
  const response = await fetch('/api/user/progress', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, xp, level, streak }),
  });
  if (!response.ok) throw new Error('Failed to update user progress');
}
