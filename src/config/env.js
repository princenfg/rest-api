import "dotenv/config";

export const config = {
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  frontendOrigin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
  port: Number(process.env.PORT || 3000),
  isProduction: process.env.NODE_ENV === "production",
};

export function validateConfig() {
  if (!config.databaseUrl) {
    throw new Error("Set DATABASE_URL before starting the API.");
  }

  if (!config.jwtSecret || Buffer.byteLength(config.jwtSecret) < 32) {
    throw new Error("Set JWT_SECRET to a random value of at least 32 bytes.");
  }
}
