import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};
app.use(logger);

let tasks = [
  { id: 1, title: "Do the homework", description: "", priority: "high", completed: false },
  { id: 2, title: "Go to the market", description: "To buy milk", priority: "low", completed: false },
];

const sendError = (res, status, message) => res.status(status).json({ error: message });

app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.get("/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return sendError(res, 404, "Task not found");
  res.status(200).json(task);
});

app.post("/tasks", (req, res) => {
  const { title, description, priority } = req.body;

  if (!title || title.trim() === "") {
    return sendError(res, 400, "Title is required");
  }

  const newTask = {
    id: Date.now(),
    title: title.trim(),
    description: description ?? "",
    priority: priority ?? "medium",
    completed: false,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = tasks.some((t) => t.id === id);
  if (!exists) return sendError(res, 404, "Task not found");

  tasks = tasks.filter((t) => t.id !== id);
  res.status(200).json({ message: "Task deleted" });
});

app.put("/tasks/:id", (req, res) => {
  const index = tasks.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) return sendError(res, 404, "Task not found");

  const { title, description, priority, completed } = req.body;
  if (!title || title.trim() === "") {
    return sendError(res, 400, "Title is required");
  }

  tasks[index] = {
    id: tasks[index].id,
    title: title.trim(),
    description: description ?? "",
    priority: priority ?? "medium",
    completed: completed ?? false,
  };

  res.status(200).json(tasks[index]);
});

app.patch("/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return sendError(res, 404, "Task not found");

  if (req.body.title !== undefined && req.body.title.trim() === "") {
    return sendError(res, 400, "Title cannot be empty");
  }

  Object.assign(task, req.body);
  task.id = Number(req.params.id);

  res.status(200).json(task);
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
