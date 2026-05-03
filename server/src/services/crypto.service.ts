import axios from "axios";
import { normalizeCrypto } from "../utils/normalizeCrypto";
import { getCache, setCache } from "../utils/cache";

export const fetchCryptoPrices = async () => {
  const cacheKey = "crypto:markets";
  const cachedData = getCache(cacheKey);

  if (cachedData) {
    console.log(`CACHE HIT: ${cacheKey}`);
    return cachedData;
  }

  console.log(`API CALL: ${cacheKey}`);

  const response = await axios.get(
    "https://api.coingecko.com/api/v3/coins/markets",
    {
      params: {
        vs_currency: "usd",
        order: "market_cap_desc",
        per_page: 20,
        page: 1
      }
    }
  );

  const normalizedData = normalizeCrypto(response.data);

  setCache(cacheKey, normalizedData, 60);

  return normalizedData;
};