const bcrypt = require("bcrypt");
const crypto = require("crypto");
const { authRepository } = require("../repositories/authRepository");
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require("../utils/jwt");
const { auditLog } = require("../utils/audit");
const { sendRecoveryEmail } = require("./email.service");

function safeUser(user) {
  const { passwordHash, ...safe } = user;
  return safe;
}

const authService = {
  async register(payload) {
    const exists = await authRepository.findUserByEmail(payload.email);
    if (exists) throw new Error("Email ja cadastrado");

    const passwordHash = await bcrypt.hash(payload.password, 10);
    const user = await authRepository.createUser({
      name: payload.name,
      email: payload.email,
      passwordHash,
      role: "USER",
    });

    const accessToken = signAccessToken({ userId: user.id, role: user.role });
    const refreshToken = signRefreshToken({ userId: user.id, role: user.role });

    await authRepository.saveRefreshToken({
      userId: user.id,
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    await auditLog({ userId: user.id, action: "REGISTER", resource: "user", resourceId: user.id });
    return { user: safeUser(user), accessToken, refreshToken };
  },

  async login(payload) {
    const user = await authRepository.findUserByEmail(payload.email);
    if (!user) throw new Error("Credenciais invalidas");

    const ok = await bcrypt.compare(payload.password, user.passwordHash);
    if (!ok) throw new Error("Credenciais invalidas");

    const accessToken = signAccessToken({ userId: user.id, role: user.role });
    const refreshToken = signRefreshToken({ userId: user.id, role: user.role });

    await authRepository.saveRefreshToken({
      userId: user.id,
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    await auditLog({ userId: user.id, action: "LOGIN", resource: "session", resourceId: user.id });
    return { user: safeUser(user), accessToken, refreshToken };
  },

  async refresh(refreshToken) {
    verifyRefreshToken(refreshToken);
    const tokenRecord = await authRepository.getRefreshToken(refreshToken);
    if (!tokenRecord) throw new Error("Refresh token invalido");

    await authRepository.revokeRefreshToken(refreshToken);

    const accessToken = signAccessToken({ userId: tokenRecord.user.id, role: tokenRecord.user.role });
    const newRefreshToken = signRefreshToken({ userId: tokenRecord.user.id, role: tokenRecord.user.role });

    await authRepository.saveRefreshToken({
      userId: tokenRecord.user.id,
      token: newRefreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return { user: safeUser(tokenRecord.user), accessToken, refreshToken: newRefreshToken };
  },

  async forgotPassword(email) {
    const user = await authRepository.findUserByEmail(email);
    if (!user) return { message: "Se o email existir, enviaremos instrucoes." };

    const token = crypto.randomBytes(24).toString("hex");
    await authRepository.createPasswordResetToken({
      token,
      userId: user.id,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    });

    const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
    const resetLink = `${clientUrl}/reset-password?token=${token}`;
    await sendRecoveryEmail(user.email, resetLink);

    return {
      message: "Se o email existir, enviaremos instrucoes.",
    };
  },

  async resetPassword(payload) {
    const reset = await authRepository.findPasswordResetToken(payload.token);
    if (!reset) throw new Error("Token invalido ou expirado");

    const passwordHash = await bcrypt.hash(payload.password, 10);
    await authRepository.updatePassword(reset.userId, passwordHash);
    await authRepository.markPasswordResetUsed(reset.id);

    await auditLog({ userId: reset.userId, action: "RESET_PASSWORD", resource: "user", resourceId: reset.userId });
    return { message: "Senha atualizada com sucesso" };
  },
};

module.exports = { authService };