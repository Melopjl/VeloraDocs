const { z } = require("zod");

const registerSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres."),
  email: z.string().email("Email invalido."),
  password: z.string().min(8, "Senha deve ter pelo menos 8 caracteres."),
});

const loginSchema = z.object({
  email: z.string().email("Email invalido."),
  password: z.string().min(1, "Senha obrigatoria."),
});

const refreshSchema = z.object({
  refreshToken: z.string().min(20),
});

const forgotPasswordSchema = z.object({
  email: z.string().email("Email invalido."),
});

const resetPasswordSchema = z.object({
  token: z.string().min(20),
  password: z.string().min(8, "Senha deve ter pelo menos 8 caracteres."),
});

module.exports = {
  registerSchema,
  loginSchema,
  refreshSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
};