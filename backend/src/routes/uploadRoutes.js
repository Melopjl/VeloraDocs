const { Router } = require("express");
const { upload, uploadFile } = require("../controllers/uploadController");
const { asyncHandler } = require("../middlewares/asyncHandler");

const router = Router();

router.post("/avatar", upload.single("file"), asyncHandler(uploadFile));
router.post("/arquivo", upload.single("file"), asyncHandler(uploadFile));

module.exports = router;