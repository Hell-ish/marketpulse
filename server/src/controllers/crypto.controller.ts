import { Request, Response } from "express";
import { fetchCryptoData } from "../services/crypto.service";

export const getCrypto = async (_req: Request, res: Response) => {
  try {
    const data = await fetchCryptoData();
    res.json(data);
  } catch (error: any) {
    console.error("CRYPTO ERROR:", error.message);

    res.status(500).json({
      error: "Failed to fetch crypto data"
    });
  }
};