const bcrypt = require("bcrypt");
const { prisma } = require("../prisma/client");
const { auditLog } = require("../utils/audit");

const userController = {
  async me(req, res) {
    const user = await prisma.user.findUnique({ where: { id: req.auth.userId } });
    if (!user) return res.status(404).json({ message: "Usuario nao encontrado" });
    const { passwordHash, ...safeUser } = user;
    return res.json(safeUser);
  },

  async updateMe(req, res) {
    const data = {};
    if (req.body.name) data.name = req.body.name;
    if (req.body.email) data.email = req.body.email;
    const user = await prisma.user.update({ where: { id: req.auth.userId }, data });
    await auditLog({ userId: req.auth.userId, action: "UPDATE_PROFILE", resource: "user", resourceId: req.auth.userId });
    const { passwordHash, ...safeUser } = user;
    return res.json(safeUser);
  },

  async changePassword(req, res) {
    const { currentPassword, newPassword } = req.body;
    const user = await prisma.user.findUnique({ where: { id: req.auth.userId } });
    if (!user) return res.status(404).json({ message: "Usuario nao encontrado" });

    const valid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!valid) return res.status(400).json({ message: "Senha atual invalida" });

    const passwordHash = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({ where: { id: req.auth.userId }, data: { passwordHash } });
    await auditLog({ userId: req.auth.userId, action: "CHANGE_PASSWORD", resource: "user", resourceId: req.auth.userId });
    return res.json({ message: "Senha alterada com sucesso" });
  },
};

module.exports = { userController };