function roleMiddleware(roles) {
  return (req, res, next) => {
    if (!req.auth || !roles.includes(req.auth.role)) {
      return res.status(403).json({ message: "Acesso negado" });
    }
    return next();
  };
}

module.exports = { roleMiddleware };