import { Router } from "express";
import { getStockData } from "../controllers/stocks.controller";

const router = Router();

router.get("/", getStockData);

export default router;