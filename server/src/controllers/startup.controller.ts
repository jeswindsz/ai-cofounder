import { Request, Response } from "express";
import prisma from "../config/prisma";

export const analyzeStartup = async (req: any, res: Response) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required",
      });
    }

    const userId = req.user.userId;

    // 1. Create Startup Idea
    const idea = await prisma.startupIdea.create({
      data: {
        userId,
        title,
        description,
        industry: "unknown",
        targetAudience: "unknown",
        status: "pending",
      },
    });

    // 2. Return response immediately (async AI later)
    return res.status(201).json({
      message: "Analysis started",
      ideaId: idea.id,
      status: idea.status,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Failed to start analysis",
      error,
    });
  }
};