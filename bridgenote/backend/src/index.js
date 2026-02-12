import "dotenv/config";
import cors from "cors";
import express from "express";
import transformRouter from "./routes/transform.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/transform", transformRouter);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`BridgeNote API listening on ${port}`);
});
