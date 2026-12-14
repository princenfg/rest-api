import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { prisma } from "./src/config/database.js";
import { config, validateConfig } from "./src/config/env.js";
import { handleError } from "./src/middleware/handleError.js";
import { authRoutes } from "./src/routes/authRoutes.js";
import { taskRoutes } from "./src/routes/taskRoutes.js";

const app = express();

app.use(cors({ origin: config.frontendOrigin, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use((req, res, next) => {
  const origin = req.get("Origin");
  if (origin && origin !== config.frontendOrigin && !["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    return res.status(403).json({ error: "Request origin is not allowed." });
  }
  next();
});
app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);
app.use((_req, res) => res.status(404).json({ error: "Route not found." }));
app.use(handleError);

try {
  validateConfig();
  await prisma.$connect();
  app.listen(config.port, () => {
    console.log(`Server running on http://localhost:${config.port}`);
  });
} catch (error) {
  console.error(`Could not start the API: ${error.message}`);
  await prisma.$disconnect();
  process.exitCode = 1;
}
