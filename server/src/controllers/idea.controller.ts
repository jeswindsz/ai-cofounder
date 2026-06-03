import { Request, Response } from "express";

import prisma from "../config/prisma";
import { ideaSchema } from "../validators/idea.validator";

// CREATE IDEA
export const createIdea = async (req: any, res: Response) => {
  try {
    const parsed = ideaSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: parsed.error.flatten(),
      });
    }

    // IMPORTANT
    const userId = req.user.userId;

    const idea = await prisma.startupIdea.create({
      data: {
        ...parsed.data,
        userId,
        status: "pending",
      },
    });

    return res.status(201).json(idea);

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

// GET IDEA BY ID
export const getIdeaById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id as string;

    const idea = await prisma.startupIdea.findUnique({
      where: { id },
    });

    if (!idea) {
      return res.status(404).json({
        message: "Idea not found",
      });
    }

    return res.json(idea);

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

// GET USER IDEAS
export const getUserIdeas = async (
  req: any,
  res: Response
) => {
  try {

    // IMPORTANT
    const userId = req.user.userId;

    const ideas = await prisma.startupIdea.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.json(ideas);

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Server error",
    });
  }
};