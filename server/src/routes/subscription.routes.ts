import { Router } from "express";
import { upgradeToPro } from "../controllers/subscription.controller";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/upgrade", authMiddleware, upgradeToPro);

export default router;