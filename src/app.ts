import cors from "cors";
import express from "express";
import helmet from "helmet";
import { errorHandler } from "./common/middlewares/error-handler.middleware";
import { notFoundHandler } from "./common/middlewares/not-found.middleware";
import env from "./config/env";
import { AppRouter } from "./router";

const app = express();

// Security middlewares
app.use(helmet({ crossOriginResourcePolicy: { policy: "same-site" } }));
app.use(cors({ origin: env.FRONTEND_BASE_URL }));
app.use("/uploads", express.static(env.UPLOADS_DIR));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", AppRouter);
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

export default app;

/**
 * Registers terminal error middleware after all application routes,
 * including optional integrations such as Swagger UI, have been mounted.
 */
export function registerErrorHandlers(): void {
  app.use(notFoundHandler);
  app.use(errorHandler);
}
