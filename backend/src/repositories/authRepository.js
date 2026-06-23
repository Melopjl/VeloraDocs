const { prisma } = require("../prisma/client");

const authRepository = {
  findUserByEmail(email) {
    return prisma.user.findUnique({ where: { email } });
  },
  createUser(data) {
    return prisma.user.create({ data });
  },
  saveRefreshToken(data) {
    return prisma.refreshToken.create({ data });
  },
  getRefreshToken(token) {
    return prisma.refreshToken.findFirst({
      where: { token, revokedAt: null, expiresAt: { gt: new Date() } },
      include: { user: true },
    });
  },
  revokeRefreshToken(token) {
    return prisma.refreshToken.updateMany({ where: { token }, data: { revokedAt: new Date() } });
  },
  createPasswordResetToken(data) {
    return prisma.passwordResetToken.create({ data });
  },
  findPasswordResetToken(token) {
    return prisma.passwordResetToken.findFirst({
      where: { token, usedAt: null, expiresAt: { gt: new Date() } },
      include: { user: true },
    });
  },
  markPasswordResetUsed(id) {
    return prisma.passwordResetToken.update({ where: { id }, data: { usedAt: new Date() } });
  },
  updatePassword(userId, passwordHash) {
    return prisma.user.update({ where: { id: userId }, data: { passwordHash } });
  },
};

module.exports = { authRepository };