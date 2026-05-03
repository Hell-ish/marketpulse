import axios from "axios";
import { normalizeStock } from "../utils/normalizeStock";
import { getCache, setCache } from "../utils/cache";

export const fetchStockQuote = async (symbol: string) => {
  const cacheKey = `stock:${symbol}`;
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    return cachedData;
  }

  const response = await axios.get("https://www.alphavantage.co/query", {
    params: {
      function: "GLOBAL_QUOTE",
      symbol,
      apikey: process.env.ALPHA_VANTAGE_API_KEY
    }
  });

  const normalizedData = normalizeStock(response.data);

  setCache(cacheKey, normalizedData, 60);

  return normalizedData;
};