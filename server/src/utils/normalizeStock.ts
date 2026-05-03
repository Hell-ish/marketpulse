export const normalizeStock = (data: any) => {
  const quote = data["Global Quote"];

  if (!quote || Object.keys(quote).length === 0) {
    return {
      message: "No stock data found"
    };
  }

  return {
    symbol: quote["01. symbol"],
    price: Number(quote["05. price"]),
    change: Number(quote["09. change"]),
    changePercent: quote["10. change percent"],
    volume: Number(quote["06. volume"]),
    latestTradingDay: quote["07. latest trading day"],
    previousClose: Number(quote["08. previous close"])
  };
};