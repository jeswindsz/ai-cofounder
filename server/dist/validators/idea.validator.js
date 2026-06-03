"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ideaSchema = void 0;
const zod_1 = require("zod");
exports.ideaSchema = zod_1.z.object({
    title: zod_1.z
        .string()
        .min(3, "Title must be at least 3 characters")
        .max(100, "Title must be at most 100 characters")
        .trim(),
    description: zod_1.z
        .string()
        .min(10, "Description must be at least 10 characters")
        .max(2000, "Description is too long")
        .trim(),
    targetAudience: zod_1.z
        .string()
        .min(3, "Target audience must be at least 3 characters")
        .max(200, "Target audience is too long")
        .trim(),
    industry: zod_1.z
        .string()
        .min(2, "Industry must be at least 2 characters")
        .max(100, "Industry is too long")
        .trim(),
    businessModel: zod_1.z
        .string()
        .min(2, "Business model must be at least 2 characters")
        .max(200, "Business model is too long")
        .trim(),
    region: zod_1.z
        .string()
        .min(2, "Region must be at least 2 characters")
        .max(100, "Region is too long")
        .trim(),
});
