import { Request, Response } from "express";
import { fetchStockQuote } from "../services/stocks.service";

export const getStockData = async (req: Request, res: Response) => {
  try {
    const symbol = req.query.symbol as string;

    if (!symbol) {
      return res.status(400).json({
        message: "Stock symbol is required. Example: /stocks?symbol=AAPL"
      });
    }

    const data = await fetchStockQuote(symbol.toUpperCase());

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch stock data"
    });
  }
};