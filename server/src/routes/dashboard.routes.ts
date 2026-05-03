import { Router } from "express";
import { getDashboardData } from "../controllers/dashboard.controller";
import { authMiddleware } from "../middleware/auth";
import { subscriptionMiddleware } from "../middleware/subscription";

const router = Router();

router.get("/", authMiddleware, subscriptionMiddleware, getDashboardData);

export default router;