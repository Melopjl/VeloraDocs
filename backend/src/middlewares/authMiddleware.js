const { verifyAccessToken } = require("../utils/jwt");

function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Nao autenticado" });
  }
  const token = header.replace("Bearer ", "");
  try {
    const payload = verifyAccessToken(token);
    req.auth = { userId: payload.userId, role: payload.role };
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Token invalido" });
  }
}

module.exports = { authMiddleware };