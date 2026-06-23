const { Router } = require("express");
const { authController } = require("../controllers/authController");
const { sendRecoveryEmail } = require("../services/email.service");
const { asyncHandler } = require("../middlewares/asyncHandler");

const router = Router();

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login do usuario
 */
router.post("/register", asyncHandler(authController.register));
router.post("/login", asyncHandler(authController.login));
router.post("/refresh", asyncHandler(authController.refresh));
router.post("/forgot-password", asyncHandler(authController.forgotPassword));
router.post("/reset-password", asyncHandler(authController.resetPassword));

router.get(
  "/teste-email",
  asyncHandler(async (_req, res) => {
    await sendRecoveryEmail("seuemail@gmail.com", "https://google.com");
    return res.send("Email enviado");
  })
);

module.exports = router;