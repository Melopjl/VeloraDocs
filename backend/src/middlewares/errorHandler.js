const { ZodError } = require("zod");

function errorHandler(err, _req, res, _next) {
  if (err instanceof ZodError) {
    const firstError = err.issues?.[0]?.message || "Erro de validacao";
    return res.status(400).json({ message: firstError, errors: err.flatten() });
  }
  if (err && err.code && err.code.startsWith("P")) {
    return res.status(400).json({ message: "Erro de banco de dados", detail: err.message });
  }
  if (err instanceof Error) {
    return res.status(400).json({ message: err.message });
  }
  return res.status(500).json({ message: "Erro interno" });
}

module.exports = { errorHandler };