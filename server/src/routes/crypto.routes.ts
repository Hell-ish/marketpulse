import { Router } from "express";
import { getCrypto } from "../controllers/crypto.controller";

const router = Router();

router.get("/", getCrypto);

export default router;