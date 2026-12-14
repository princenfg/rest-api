import jwt from "jsonwebtoken";
import { config } from "../config/env.js";
import { sessionCookie, sessionOptions } from "../middleware/authenticate.js";
import { authenticateUser, registerUser } from "../services/authService.js";

const sessionDuration = 24 * 60 * 60;

function sendSession(res, user, status) {
  const token = jwt.sign({}, config.jwtSecret, {
    algorithm: "HS256",
    subject: String(user.id),
    expiresIn: sessionDuration,
  });
  res.cookie(sessionCookie, token, { ...sessionOptions, maxAge: sessionDuration * 1000 });
  res.status(status).json(user);
}

export async function register(req, res) {
  const user = await registerUser(req.validated.body);
  sendSession(res, user, 201);
}

export async function login(req, res) {
  const user = await authenticateUser(req.validated.body);

  if (!user) {
    return res.status(401).json({ error: "Incorrect email or password." });
  }

  sendSession(res, user, 200);
}

export function logout(_req, res) {
  res.clearCookie(sessionCookie, sessionOptions);
  res.status(204).end();
}
