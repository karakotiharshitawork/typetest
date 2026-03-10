// User Types
export type UserRole = 'USER' | 'ADMIN' | 'MODERATOR';

export interface User {
  id: string;
  email: string;
  username: string;
  displayName?: string;
  avatar?: string;
  bio?: string;
  role: UserRole;
  theme: string;
  totalTests: number;
  bestWpm: number;
  averageWpm: number;
  currentStreak: number;
  longestStreak: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserStats {
  totalTests: number;
  bestWpm: number;
  averageWpm: number;
  averageAccuracy: number;
  totalTypedCharacters: number;
  streak: number;
  achievements: string[];
  currentStreak: number;
  longestStreak: number;
}

// Typing Test Types
export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD' | 'EXPERT';

export interface TypingTest {
  id: string;
  title: string;
  content: string;
  difficulty: Difficulty;
  language: string;
  wordCount: number;
  createdAt: Date;
}

export interface TestResult {
  id: string;
  userId: string;
  testId?: string;
  wpm: number;
  accuracy: number;
  duration: number; // seconds
  totalKeystrokes: number;
  correctKeystrokes: number;
  errors: number;
  mistakeDetails?: Record<string, unknown>;
  rawText: string;
  completedAt: Date;
}

// Practice Types
export type LessonType = 'words' | 'sentences' | 'paragraphs';

export interface PracticeLesson {
  type: LessonType;
  difficulty: Difficulty;
  content: string;
  wordCount: number;
}

export interface PracticeLog {
  id: string;
  userId: string;
  lessonType: LessonType;
  difficulty: Difficulty;
  wpm: number;
  accuracy: number;
  completedAt: Date;
}

// Achievement Types
export type AchievementRarity = 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: string;
  rarity: AchievementRarity;
}

export interface UserAchievement {
  id: string;
  userId: string;
  achievementId: string;
  achievement: Achievement;
  unlockedAt: Date;
}

// Leaderboard Types
export type Timeframe = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'ALL_TIME';

export interface LeaderboardEntry {
  id: string;
  userId: string;
  user?: User;
  wpm: number;
  accuracy: number;
  testCount: number;
  bestWpm: number;
  averageWpm: number;
  rank: number;
  timeframe: Timeframe;
}

export interface LeaderboardUser {
  id: string;
  username: string;
  displayName: string;
  avatar?: string;
  wpm: number;
  accuracy: number;
  rank: number;
  testCount: number;
}

// Keyboard Diagnostic Types
export interface KeyboardDiagnostic {
  id: string;
  userId?: string;
  keyData: Record<string, unknown>;
  stuckKeys: string[];
  missingKeys: string[];
  responseTime: number;
  testedAt: Date;
}

// Authentication Types
export interface AuthRequest {
  email: string;
  password: string;
}

export interface SignUpRequest extends AuthRequest {
  username: string;
  displayName?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface Session {
  id: string;
  userId: string;
  token: string;
  expiresAt: Date;
  createdAt: Date;
}

// Store Types
export interface TypingTestStore {
  testText: string;
  userInput: string;
  isActive: boolean;
  duration: number;
  startTime: number | null;
  currentIndex: number;

  setTestText: (text: string) => void;
  setUserInput: (input: string) => void;
  setIsActive: (active: boolean) => void;
  setDuration: (duration: number) => void;
  setStartTime: (time: number) => void;
  reset: () => void;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Notification Types
export interface Notification {
  id: string;
  userId?: string;
  type: 'achievement' | 'rank_change' | 'record_broken' | 'milestone';
  title: string;
  message: string;
  read: boolean;
  relatedId?: string;
  createdAt: Date;
}

// Toast Props
export interface ToastProps {
  id: string;
  title?: string;
  description?: string;
  variant?: 'default' | 'success' | 'error' | 'warning';
  duration?: number;
}
