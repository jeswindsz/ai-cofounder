"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReportById = exports.getIdeaStatus = exports.getUserReports = exports.getReportByIdea = exports.generateReport = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
const report_queue_1 = require("../queues/report.queue");
/**
 * Generate AI report (queues background job)
 */
const generateReport = async (req, res) => {
    try {
        const { startupIdeaId } = req.body;
        if (!startupIdeaId) {
            return res.status(400).json({
                message: "startupIdeaId is required",
            });
        }
        // 1. Find idea
        const idea = await prisma_1.default.startupIdea.findUnique({
            where: { id: startupIdeaId },
        });
        if (!idea) {
            return res.status(404).json({
                message: "Idea not found",
            });
        }
        // 2. Ownership check
        if (idea.userId !== req.user.userId) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }
        // 3. Find user
        const user = await prisma_1.default.user.findUnique({
            where: { id: idea.userId },
        });
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        // 4. Credits check
        if (user.credits <= 0) {
            return res.status(403).json({
                message: "Not enough credits",
            });
        }
        // 5. Prevent duplicate report
        const existingReport = await prisma_1.default.report.findUnique({
            where: {
                startupIdeaId,
            },
        });
        if (existingReport) {
            return res.status(400).json({
                message: "Report already exists",
            });
        }
        // 6. Mark idea as processing
        await prisma_1.default.startupIdea.update({
            where: { id: startupIdeaId },
            data: { status: "processing" },
        });
        // 7. Queue job
        const job = await report_queue_1.reportQueue.add("generate-report", {
            startupIdeaId,
            userId: idea.userId,
        });
        return res.status(202).json({
            success: true,
            message: "Report queued successfully",
            jobId: job.id,
        });
    }
    catch (err) {
        console.error("generateReport error:", err);
        return res.status(500).json({
            message: "Failed to queue report",
        });
    }
};
exports.generateReport = generateReport;
/**
 * Get report by ideaId
 */
const getReportByIdea = async (req, res) => {
    try {
        const { ideaId } = req.params;
        const idea = await prisma_1.default.startupIdea.findUnique({
            where: { id: ideaId },
        });
        if (!idea) {
            return res.status(404).json({
                message: "Idea not found",
            });
        }
        if (idea.userId !== req.user.userId) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }
        const report = await prisma_1.default.report.findUnique({
            where: { startupIdeaId: ideaId },
        });
        if (!report) {
            return res.status(404).json({
                message: "No report found",
            });
        }
        return res.status(200).json(report);
    }
    catch (err) {
        console.error("getReportByIdea error:", err);
        return res.status(500).json({
            message: "Error fetching report",
        });
    }
};
exports.getReportByIdea = getReportByIdea;
/**
 * Get all reports for logged-in user
 */
const getUserReports = async (req, res) => {
    try {
        const userId = req.user.userId;
        const reports = await prisma_1.default.report.findMany({
            where: {
                startupIdea: {
                    userId,
                },
            },
            include: {
                startupIdea: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
        return res.status(200).json(reports);
    }
    catch (err) {
        console.error("getUserReports error:", err);
        return res.status(500).json({
            message: "Failed to fetch reports",
        });
    }
};
exports.getUserReports = getUserReports;
/**
 * Poll idea processing status
 */
const getIdeaStatus = async (req, res) => {
    try {
        const { ideaId } = req.params;
        const idea = await prisma_1.default.startupIdea.findUnique({
            where: { id: ideaId },
            select: { status: true },
        });
        if (!idea) {
            return res.status(404).json({
                message: "Idea not found",
            });
        }
        return res.status(200).json({
            status: idea.status,
        });
    }
    catch (err) {
        console.error("getIdeaStatus error:", err);
        return res.status(500).json({
            message: "Failed to fetch status",
        });
    }
};
exports.getIdeaStatus = getIdeaStatus;
/**
 * Get report by report ID (optional utility route)
 */
const getReportById = async (req, res) => {
    try {
        const { id } = req.params;
        const report = await prisma_1.default.report.findUnique({
            where: { id },
            include: {
                startupIdea: true,
            },
        });
        if (!report) {
            return res.status(404).json({
                error: "Report not found",
            });
        }
        return res.status(200).json(report);
    }
    catch (err) {
        console.error("getReportById error:", err);
        return res.status(500).json({
            message: "Error fetching report by id",
        });
    }
};
exports.getReportById = getReportById;
