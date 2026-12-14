export function validateRequest(schema, source = "body") {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      return res.status(400).json({
        error: result.error.issues[0].message,
        details: result.error.issues.map(({ path, message }) => ({ path, message })),
      });
    }

    req.validated ??= {};
    req.validated[source] = result.data;
    next();
  };
}
