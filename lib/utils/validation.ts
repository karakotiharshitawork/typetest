import * as z from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be at most 20 characters')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Username can only contain letters, numbers, underscores, and hyphens'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data: any) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const testResultSchema = z.object({
  wpm: z.number().min(0),
  accuracy: z.number().min(0).max(100),
  duration: z.number().min(1),
  totalKeystrokes: z.number().min(0),
  correctKeystrokes: z.number().min(0),
  errors: z.number().min(0),
  rawText: z.string(),
  testId: z.string().optional(),
});

export const updateProfileSchema = z.object({
  displayName: z.string().optional(),
  bio: z.string().max(500).optional(),
  avatar: z.string().url().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type TestResultInput = z.infer<typeof testResultSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
