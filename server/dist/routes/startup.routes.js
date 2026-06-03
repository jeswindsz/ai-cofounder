"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const startup_controller_1 = require("../controllers/startup.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// protected route (user must be logged in)
router.post("/analyze", auth_middleware_1.protect, startup_controller_1.analyzeStartup);
exports.default = router;
