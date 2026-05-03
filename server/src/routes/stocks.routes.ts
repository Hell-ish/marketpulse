import { Router } from "express";
import { getStock } from "../controllers/stocks.controller";

const router = Router();

router.get("/", getStock);

export default router;