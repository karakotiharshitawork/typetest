import { create } from 'zustand';
import { TypingTestStore } from '@/lib/types';

export const useTypingStore = create<TypingTestStore>((set: any) => ({
  testText: '',
  userInput: '',
  isActive: false,
  duration: 60,
  startTime: null,
  currentIndex: 0,

  setTestText: (text: string) => set({ testText: text }),
  setUserInput: (input: string) => set({ userInput: input }),
  setIsActive: (active: boolean) => set({ isActive: active }),
  setDuration: (duration: number) => set({ duration }),
  setStartTime: (time: number | null) => set({ startTime: time }),
  reset: () =>
    set({
      testText: '',
      userInput: '',
      isActive: false,
      startTime: null,
      currentIndex: 0,
    }),
}));

interface AuthStore {
  user: any | null;
  isLoading: boolean;
  setUser: (user: any) => void;
  setIsLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set: any) => ({
  user: null,
  isLoading: true,
  setUser: (user: any) => set({ user }),
  setIsLoading: (loading: boolean) => set({ isLoading: loading }),
  logout: () => set({ user: null }),
}));

interface ThemeStore {
  isDark: boolean;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeStore>((set: any) => ({
  isDark: false,
  toggleTheme: () => set((state: any) => ({ isDark: !state.isDark })),
}));
