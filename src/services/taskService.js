import { prisma } from "../config/database.js";

export function listTasks(userId) {
  return prisma.task.findMany({ where: { userId }, orderBy: { id: "asc" } });
}

export function getTask(userId, id) {
  return prisma.task.findUnique({ where: { id, userId } });
}

export function createTask(userId, data) {
  return prisma.task.create({ data: { ...data, userId } });
}

export function updateTask(userId, id, data) {
  return prisma.task.update({ where: { id, userId }, data });
}

export function deleteTask(userId, id) {
  return prisma.task.delete({ where: { id, userId } });
}
