import { z } from "zod";

const taskFields = z.strictObject({
  title: z.string().trim().min(1, "Title is required.").max(200),
  description: z.string().trim().max(5000).nullable(),
  priority: z.enum(["low", "medium", "high"]),
  completed: z.boolean(),
});

export const taskIdSchema = z.object({
  id: z.string().regex(/^\d+$/, "Invalid task ID.").transform(Number).pipe(
    z.int().min(1).max(2147483647),
  ),
});

export const createTaskSchema = taskFields.omit({ completed: true }).extend({
  description: taskFields.shape.description.optional(),
  priority: taskFields.shape.priority.optional(),
});

export const updateTaskSchema = taskFields.extend({
  description: taskFields.shape.description.default(null),
  priority: taskFields.shape.priority.default("medium"),
  completed: taskFields.shape.completed.default(false),
});
