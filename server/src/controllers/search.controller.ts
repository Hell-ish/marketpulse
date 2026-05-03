import { Request, Response } from "express";
import { fetchCryptoData } from "../services/crypto.service";
import { fetchStockQuote } from "../services/stocks.service";

export const searchAssets = async (req: Request, res: Response) => {
  try {
    const query = (req.query.q as string)?.toLowerCase();

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const cryptoData = await fetchCryptoData();

    const filteredCrypto = cryptoData.filter(
      (coin: any) =>
        coin.name.toLowerCase().includes(query) ||
        coin.symbol.toLowerCase().includes(query)
    );

    let stock = null;

    // simple heuristic: if query looks like stock symbol
    if (query.length <= 5) {
      try {
        stock = await fetchStockQuote(query.toUpperCase());
      } catch {
        stock = null;
      }
    }

    res.json({
      crypto: filteredCrypto,
      stock
    });
  } catch (error: any) {
    console.error("SEARCH ERROR:", error.message);

    res.status(500).json({
      error: "Search failed"
    });
  }
};