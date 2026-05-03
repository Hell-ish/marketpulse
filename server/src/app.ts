import cryptoRoutes from "./routes/crypto.routes";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.use("/crypto", cryptoRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "MarketPulse API is running"
  });
});

export default app;