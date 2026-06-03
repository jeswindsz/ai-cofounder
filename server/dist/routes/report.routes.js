"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const report_controller_1 = require("../controllers/report.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = express_1.default.Router();
/**
 * Create / queue report
 */
router.post("/generate", auth_middleware_1.protect, report_controller_1.generateReport);
/**
 * Get all reports for logged-in user
 */
router.get("/user", auth_middleware_1.protect, report_controller_1.getUserReports);
/**
 * Get report by IDEA ID (used during polling flow)
 */
router.get("/idea/:ideaId", auth_middleware_1.protect, report_controller_1.getReportByIdea);
/**
 * Get report by REPORT ID (direct fetch)
 */
router.get("/:id", auth_middleware_1.protect, report_controller_1.getReportById);
exports.default = router;
