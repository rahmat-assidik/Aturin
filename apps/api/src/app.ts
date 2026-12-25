import express from "express";
import healthRouter from "./routes/health";

const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));
app.use("/api", healthRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Rute tidak ditemukan." });
});

export default app;
