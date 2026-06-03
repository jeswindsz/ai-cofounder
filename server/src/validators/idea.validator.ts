import { z } from "zod";

export const ideaSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be at most 100 characters")
    .trim(),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(2000, "Description is too long")
    .trim(),

  targetAudience: z
    .string()
    .min(3, "Target audience must be at least 3 characters")
    .max(200, "Target audience is too long")
    .trim(),

  industry: z
    .string()
    .min(2, "Industry must be at least 2 characters")
    .max(100, "Industry is too long")
    .trim(),

  businessModel: z
    .string()
    .min(2, "Business model must be at least 2 characters")
    .max(200, "Business model is too long")
    .trim(),

  region: z
    .string()
    .min(2, "Region must be at least 2 characters")
    .max(100, "Region is too long")
    .trim(),
});