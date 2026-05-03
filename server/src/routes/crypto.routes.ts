import { Router } from "express";
import { getCryptoData } from "../controllers/crypto.controller";

const router = Router();

router.get("/", getCryptoData);

export default router;