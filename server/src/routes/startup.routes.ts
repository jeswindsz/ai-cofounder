import { Router } from "express";
import { analyzeStartup } from "../controllers/startup.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();

// protected route (user must be logged in)
router.post("/analyze", protect, analyzeStartup);

export default router;