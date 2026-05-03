import { Request, Response } from "express";
import { fetchStockQuote } from "../services/stocks.service";

export const getStock = async (req: Request, res: Response) => {
  try {
    const symbol = req.query.symbol as string;

    if (!symbol) {
      return res.status(400).json({
        error: "Symbol is required"
      });
    }

    const data = await fetchStockQuote(symbol.toUpperCase());

    res.json(data);
  } catch (error: any) {
    console.error("STOCK ERROR:", error.message);

    res.status(500).json({
      error: "Failed to fetch stock data"
    });
  }
};