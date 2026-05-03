import { Router } from "express";
import { searchAssets } from "../controllers/search.controller";

const router = Router();

router.get("/", searchAssets);

export default router;