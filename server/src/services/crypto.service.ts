import axios from "axios";
import { getCache, setCache } from "../utils/cache";

export const fetchCryptoData = async () => {
  const cacheKey = "crypto:top10";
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
        per_page: 10,
        page: 1
      }
    }
  );

  const data = response.data.map((coin: any) => ({
    id: coin.id,
    name: coin.name,
    symbol: coin.symbol,
    price: coin.current_price,
    marketCap: coin.market_cap,
    change24h: coin.price_change_percentage_24h
  }));

  setCache(cacheKey, data, 60); // cache for 60s

  return data;
};