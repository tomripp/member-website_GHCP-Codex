import { z } from "zod";

export const registerSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
  locale: z.string().default("en"),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
  locale: z.string().default("en"),
});

export const forgotPasswordSchema = z.object({
  email: z.email(),
  locale: z.string().default("en"),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(10),
  password: z.string().min(8),
  locale: z.string().default("en"),
});
