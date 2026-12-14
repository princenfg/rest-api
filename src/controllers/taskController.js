import * as tasks from "../services/taskService.js";

export async function listTasks(req, res) {
  res.json(await tasks.listTasks(req.userId));
}

export async function getTask(req, res) {
  const task = await tasks.getTask(req.userId, req.validated.params.id);

  if (!task) {
    return res.status(404).json({ error: "Task not found." });
  }

  res.json(task);
}

export async function createTask(req, res) {
  const task = await tasks.createTask(req.userId, req.validated.body);
  res.status(201).json(task);
}

export async function updateTask(req, res) {
  const task = await tasks.updateTask(req.userId, req.validated.params.id, req.validated.body);
  res.json(task);
}

export async function deleteTask(req, res) {
  await tasks.deleteTask(req.userId, req.validated.params.id);
  res.status(204).end();
}
