"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const idea_controller_1 = require("../controllers/idea.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = express_1.default.Router();
router.post("/create", idea_controller_1.createIdea);
router.get("/user", auth_middleware_1.protect, idea_controller_1.getUserIdeas);
router.get("/:id", idea_controller_1.getIdeaById);
exports.default = router;
