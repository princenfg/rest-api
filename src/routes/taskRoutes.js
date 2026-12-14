import { Router } from "express";
import { createTask, deleteTask, getTask, listTasks, updateTask } from "../controllers/taskController.js";
import { authenticate } from "../middleware/authenticate.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { createTaskSchema, taskIdSchema, updateTaskSchema } from "../validators/tasks.js";

export const taskRoutes = Router();
const validateId = validateRequest(taskIdSchema, "params");

taskRoutes.use(authenticate);
taskRoutes.get("/", listTasks);
taskRoutes.get("/:id", validateId, getTask);
taskRoutes.post("/", validateRequest(createTaskSchema), createTask);
taskRoutes.put("/:id", validateId, validateRequest(updateTaskSchema), updateTask);
taskRoutes.delete("/:id", validateId, deleteTask);
