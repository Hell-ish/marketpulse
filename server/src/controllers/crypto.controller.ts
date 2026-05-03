import { Request, Response } from "express";
import { fetchCryptoPrices } from "../services/crypto.service";

export const getCryptoData = async (
  req: Request,
  res: Response
) => {
  try {
    const data = await fetchCryptoPrices();

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch crypto data"
    });
  }
};