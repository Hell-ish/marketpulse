import axios from "axios";
import { normalizeCrypto } from "../utils/normalizeCrypto";

export const fetchCryptoPrices = async () => {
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

  return normalizeCrypto(response.data);
};