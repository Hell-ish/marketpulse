import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { apiRateLimiter } from "./middleware/rateLimiter";
import cryptoRoutes from "./routes/crypto.routes";
import stockRoutes from "./routes/stocks.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import searchRoutes from "./routes/search.routes";

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(apiRateLimiter);
app.use("/dashboard", dashboardRoutes);
app.use("/crypto", cryptoRoutes);
app.use("/stocks", stockRoutes);
app.use("/search", searchRoutes);
app.get("/", (_req, res) => {
  res.json({
    message: "MarketPulse API is running"
  });
});

export default app;