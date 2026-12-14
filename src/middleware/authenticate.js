import jwt from "jsonwebtoken";
import { config } from "../config/env.js";

export const sessionCookie = "jwt";
export const sessionOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: config.isProduction,
  path: "/",
};

export function authenticate(req, res, next) {
  try {
    const token = req.cookies[sessionCookie];
    const payload = jwt.verify(token, config.jwtSecret, { algorithms: ["HS256"] });
    const userId = Number(payload.sub);

    if (Number.isSafeInteger(userId) && userId > 0) {
      req.userId = userId;
      return next();
    }
  } catch {
    // A missing, invalid, or expired session requires a new login.
  }

  res.status(401).json({ error: "Please sign in." });
}
