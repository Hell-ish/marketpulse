export const normalizeCrypto = (coins: any[]) => {
  return coins.map((coin) => ({
    id: coin.id,
    symbol: coin.symbol,
    name: coin.name,
    image: coin.image,
    price: coin.current_price,
    marketCap: coin.market_cap,
    rank: coin.market_cap_rank,
    change24h: coin.price_change_percentage_24h,
    lastUpdated: coin.last_updated
  }));
};