import { z } from "zod";

const email = z.string().trim().pipe(z.email()).transform((value) => value.toLowerCase());
const password = z.string().min(1, "Password is required.").refine(
  (value) => Buffer.byteLength(value) <= 72,
  { message: "Password must be 72 bytes or fewer." },
);

export const loginSchema = z.strictObject({ email, password });
export const registerSchema = loginSchema.extend({
  name: z.string().trim().min(1, "Name is required.").max(100),
  password: z.string().min(8, "Password must have at least 8 characters.").pipe(password),
});
