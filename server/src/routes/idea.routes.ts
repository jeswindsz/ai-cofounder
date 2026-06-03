import express from "express";

import {
  createIdea,
  getIdeaById,
  getUserIdeas,
} from "../controllers/idea.controller";

import { protect } from "../middleware/auth.middleware";

const router = express.Router();

router.post("/create", createIdea);

router.get("/user", protect, getUserIdeas);

router.get("/:id", getIdeaById);

export default router;