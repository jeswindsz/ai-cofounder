"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserIdeas = exports.getIdeaById = exports.createIdea = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
const idea_validator_1 = require("../validators/idea.validator");
// CREATE IDEA
const createIdea = async (req, res) => {
    try {
        const parsed = idea_validator_1.ideaSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                message: "Validation failed",
                errors: parsed.error.flatten(),
            });
        }
        // IMPORTANT
        const userId = req.user.userId;
        const idea = await prisma_1.default.startupIdea.create({
            data: {
                ...parsed.data,
                userId,
                status: "pending",
            },
        });
        return res.status(201).json(idea);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error",
        });
    }
};
exports.createIdea = createIdea;
// GET IDEA BY ID
const getIdeaById = async (req, res) => {
    try {
        const id = req.params.id;
        const idea = await prisma_1.default.startupIdea.findUnique({
            where: { id },
        });
        if (!idea) {
            return res.status(404).json({
                message: "Idea not found",
            });
        }
        return res.json(idea);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error",
        });
    }
};
exports.getIdeaById = getIdeaById;
// GET USER IDEAS
const getUserIdeas = async (req, res) => {
    try {
        // IMPORTANT
        const userId = req.user.userId;
        const ideas = await prisma_1.default.startupIdea.findMany({
            where: {
                userId,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
        return res.json(ideas);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error",
        });
    }
};
exports.getUserIdeas = getUserIdeas;
