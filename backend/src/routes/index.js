const { Router } = require("express");
const authRoutes = require("./authRoutes");
const userRoutes = require("./userRoutes");
const uploadRoutes = require("./uploadRoutes");
const { createCrudRoutes } = require("./crudRoutesFactory");
const { authMiddleware } = require("../middlewares/authMiddleware");
const { roleMiddleware } = require("../middlewares/roleMiddleware");

const router = Router();

router.use("/auth", authRoutes);

router.use(authMiddleware);
router.use("/users", userRoutes);

router.use("/projects", createCrudRoutes("project"));
router.use("/project-members", createCrudRoutes("projectMember"));
router.use("/categories", createCrudRoutes("category"));
router.use("/templates", createCrudRoutes("template"));
router.use("/documents", createCrudRoutes("document"));
router.use("/document-versions", createCrudRoutes("documentVersion"));
router.use("/comments", createCrudRoutes("comment"));
router.use("/favorites", createCrudRoutes("favorite"));
router.use("/notifications", createCrudRoutes("notification"));
router.use("/uploads", uploadRoutes);
router.use("/permissions", createCrudRoutes("permission"));
router.use("/shares", createCrudRoutes("share"));
router.use("/audit-logs", roleMiddleware(["ADMIN"]), createCrudRoutes("auditLog"));

module.exports = router;