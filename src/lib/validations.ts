import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("请输入有效的邮箱地址"),
  password: z.string().min(6, "密码至少 6 位"),
});

export const registerSchema = z.object({
  name: z.string().min(1, "请输入昵称").max(50),
  email: z.string().email("请输入有效的邮箱地址"),
  password: z.string().min(6, "密码至少 6 位"),
});

export const progressSchema = z.object({
  sentenceId: z.string(),
  quality: z.number().int().min(0).max(5),
  isCorrect: z.boolean(),
  timeSpent: z.number().int().min(0).optional(), // ms
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ProgressInput = z.infer<typeof progressSchema>;
