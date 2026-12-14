import bcrypt from "bcryptjs";
import { prisma } from "../config/database.js";

const publicFields = { id: true, name: true, email: true };

export async function registerUser({ name, email, password }) {
  return prisma.user.create({
    data: { name, email, password: await bcrypt.hash(password, 12) },
    select: publicFields,
  });
}

export async function authenticateUser({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return null;
  }

  return { id: user.id, name: user.name, email: user.email };
}
