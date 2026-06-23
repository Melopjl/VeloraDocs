const {
  registerSchema,
  loginSchema,
  refreshSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} = require("../validators/authValidators");
const { authService } = require("../services/authService");

const authController = {
  async register(req, res) {
    const payload = registerSchema.parse(req.body);
    const result = await authService.register(payload);
    return res.status(201).json(result);
  },

  async login(req, res) {
    const payload = loginSchema.parse(req.body);
    const result = await authService.login(payload);
    return res.json(result);
  },

  async refresh(req, res) {
    const payload = refreshSchema.parse(req.body);
    const result = await authService.refresh(payload.refreshToken);
    return res.json(result);
  },

  async forgotPassword(req, res) {
    const payload = forgotPasswordSchema.parse(req.body);
    const result = await authService.forgotPassword(payload.email);
    return res.json(result);
  },

  async resetPassword(req, res) {
    const payload = resetPasswordSchema.parse(req.body);
    const result = await authService.resetPassword(payload);
    return res.json(result);
  },
};

module.exports = { authController };