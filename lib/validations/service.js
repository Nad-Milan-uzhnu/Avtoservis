import { z } from "zod";

export const createServiceSchema = z.object({
  name: z
    .string()
    .min(1, "Назва обов'язкова")
    .max(100, "Максимум 100 символів")
    .trim(),

  description: z
    .string()
    .max(500, "Максимум 500 символів")
    .trim(),

  price: z
    .number({
      invalid_type_error: "Ціна має бути числом",
    })
    .min(0, "Ціна не може бути від'ємною'),

  category: z
    .string()
    .min(1, "Категорія обов'язкова"),

  available: z.boolean().optional().default(true),
});

export const updateServiceSchema =
  createServiceSchema.partial();