import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserState {
  userId: string;
  username: string;
  xp: number;
  level: number;
  streak: number;
  setUser: (userId: string, username: string) => void;
  updateXP: (xpToAdd: number) => void;
  updateLevel: (newLevel: number) => void;
  updateStreak: (newStreak: number) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      userId: 'demo-user',
      username: 'أحمد',
      xp: 0,
      level: 1,
      streak: 0,
      setUser: (userId, username) => set({ userId, username }),
      updateXP: (xpToAdd) => set((state) => {
        const newXp = state.xp + xpToAdd;
        const xpForNextLevel = state.level * 500;
        const newLevel = newXp >= xpForNextLevel ? state.level + 1 : state.level;
        return { xp: newXp, level: newLevel };
      }),
      updateLevel: (newLevel) => set({ level: newLevel }),
      updateStreak: (newStreak) => set({ streak: newStreak }),
    }),
    {
      name: 'medical-learning-user',
    }
  )
);
