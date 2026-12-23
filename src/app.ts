import express, { Application, Request, Response } from "express";
import { env } from "./config/env.js";
import cors from "cors";

const app: Application = express();

// Built-in Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: env.CORS_ORIGIN }));

// Health Check Route
app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

// TODO:
// app.use('/api/v1', mainRouter);

export default app;
