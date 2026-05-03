import axios from "axios";
import { normalizeStock } from "../utils/normalizeStock";
import { getCache, setCache } from "../utils/cache";

export const fetchStockQuote = async (symbol: string) => {
  const cacheKey = `stock:${symbol}`;
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    console.log(`CACHE HIT: ${cacheKey}`);
    return cachedData;
  }

  console.log(`API CALL: ${cacheKey}`);

  const response = await axios.get("https://www.alphavantage.co/query", {
    params: {
      function: "GLOBAL_QUOTE",
      symbol,
      apikey: process.env.ALPHA_VANTAGE_API_KEY
    }
  });

  const data = response.data;

  if (!data["Global Quote"] || Object.keys(data["Global Quote"]).length === 0) {
    throw new Error("Invalid API response");
  }

  const normalizedData = normalizeStock(data);

  setCache(cacheKey, normalizedData, 60);

  return normalizedData;
};