import express from "express";

import {
  generateReport,
  getReportByIdea,
  getUserReports,
  getReportById,
} from "../controllers/report.controller";

import { protect } from "../middleware/auth.middleware";

const router = express.Router();

/**
 * Create / queue report
 */
router.post("/generate", protect, generateReport);

/**
 * Get all reports for logged-in user
 */
router.get("/user", protect, getUserReports);

/**
 * Get report by IDEA ID (used during polling flow)
 */
router.get("/idea/:ideaId", protect, getReportByIdea);

/**
 * Get report by REPORT ID (direct fetch)
 */
router.get("/:id", protect, getReportById);

export default router;