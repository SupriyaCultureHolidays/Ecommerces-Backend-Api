import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { globalLimiter } from "./middlewares/rateLimiter.js";
import errorHandler from "./middlewares/errorHandler.js";
import authRoutes from "./modules/auth/auth.routes.js";

const app = express();

// ── Security & parsing ───────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "*", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(globalLimiter);

// ── Routes ───────────────────────────────────────────────────────────────────
app.use("/api/v1/auth", authRoutes);

// ── Health check ─────────────────────────────────────────────────────────────
app.get("/health", (req, res) => res.json({ success: true, message: "Server is running" }));

// ── 404 ───────────────────────────────────────────────────────────────────────
app.use((req, res) => res.status(404).json({ success: false, message: "Route not found" }));

// ── Global error handler (must be last) ──────────────────────────────────────
app.use(errorHandler);

export default app;
