import { Request, Response } from "express";
import { fetchCryptoData } from "../services/crypto.service";
import { fetchStockQuote } from "../services/stocks.service";

export const getDashboardData = async (req: Request, res: Response) => {
  try {
    const symbol = (req.query.symbol as string) || "AAPL";

    const [crypto, stock] = await Promise.all([
      fetchCryptoData(),
      fetchStockQuote(symbol.toUpperCase())
    ]);

    res.json({
      stock,
      crypto,
      meta: {
        symbol: symbol.toUpperCase(),
        generatedAt: new Date().toISOString()
      }
    });
  } catch (error: any) {
    console.error("DASHBOARD ERROR:", error.message);

    res.status(500).json({
      error: "Failed to fetch dashboard data"
    });
  }
};