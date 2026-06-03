import prisma from "../config/prisma";
import { reportQueue } from "../queues/report.queue";

/**
 * Generate AI report (queues background job)
 */
export const generateReport = async (req: any, res: any) => {
  try {
    const { startupIdeaId } = req.body;

    if (!startupIdeaId) {
      return res.status(400).json({
        message: "startupIdeaId is required",
      });
    }

    // 1. Find idea
    const idea = await prisma.startupIdea.findUnique({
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
    const user = await prisma.user.findUnique({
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
    const existingReport = await prisma.report.findUnique({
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
    await prisma.startupIdea.update({
      where: { id: startupIdeaId },
      data: { status: "processing" },
    });

    // 7. Queue job
    const job = await reportQueue.add("generate-report", {
      startupIdeaId,
      userId: idea.userId,
    });

    return res.status(202).json({
      success: true,
      message: "Report queued successfully",
      jobId: job.id,
    });
  } catch (err) {
    console.error("generateReport error:", err);

    return res.status(500).json({
      message: "Failed to queue report",
    });
  }
};

/**
 * Get report by ideaId
 */
export const getReportByIdea = async (req: any, res: any) => {
  try {
    const { ideaId } = req.params;

    const idea = await prisma.startupIdea.findUnique({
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

    const report = await prisma.report.findUnique({
      where: { startupIdeaId: ideaId },
    });

    if (!report) {
      return res.status(404).json({
        message: "No report found",
      });
    }

    return res.status(200).json(report);
  } catch (err) {
    console.error("getReportByIdea error:", err);

    return res.status(500).json({
      message: "Error fetching report",
    });
  }
};

/**
 * Get all reports for logged-in user
 */
export const getUserReports = async (req: any, res: any) => {
  try {
    const userId = req.user.userId;

    const reports = await prisma.report.findMany({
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
  } catch (err) {
    console.error("getUserReports error:", err);

    return res.status(500).json({
      message: "Failed to fetch reports",
    });
  }
};

/**
 * Poll idea processing status
 */
export const getIdeaStatus = async (req: any, res: any) => {
  try {
    const { ideaId } = req.params;

    const idea = await prisma.startupIdea.findUnique({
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
  } catch (err) {
    console.error("getIdeaStatus error:", err);

    return res.status(500).json({
      message: "Failed to fetch status",
    });
  }
};

/**
 * Get report by report ID (optional utility route)
 */
export const getReportById = async (req: any, res: any) => {
  try {
    const { id } = req.params;

    const report = await prisma.report.findUnique({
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
  } catch (err) {
    console.error("getReportById error:", err);

    return res.status(500).json({
      message: "Error fetching report by id",
    });
  }
};