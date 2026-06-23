const { Router } = require("express");
const { userController } = require("../controllers/userController");
const { asyncHandler } = require("../middlewares/asyncHandler");

const router = Router();

router.get("/me", asyncHandler(userController.me));
router.patch("/me", asyncHandler(userController.updateMe));
router.patch("/change-password", asyncHandler(userController.changePassword));

module.exports = router;