import { z } from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .min(2, "Ім'я мінімум 2 символи")
    .max(50, "Ім'я максимум 50 символів")
    .trim(),

  email: z
    .string()
    .email("Некоректний email")
    .toLowerCase()
    .trim(),

  password: z
    .string()
    .min(6, "Пароль мінімум 6 символів")
    .max(100, "Пароль максимум 100 символів"),
});

export const updateRoleSchema = z.object({
  role: z.enum(["user", "admin"], {
    message: "Роль має бути user або admin",
  }),
});