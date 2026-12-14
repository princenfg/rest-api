export function handleError(error, _req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body." });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({ error: "Request body is too large." });
  }

  if (error.code === "P2002") {
    return res.status(409).json({ error: "An account with that email already exists." });
  }

  if (error.code === "P2025") {
    return res.status(404).json({ error: "Task not found." });
  }

  console.error(error);
  res.status(500).json({ error: "An unexpected error occurred." });
}
