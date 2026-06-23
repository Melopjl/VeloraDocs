const { Router } = require("express");
const { createCrudController } = require("../controllers/crudController");
const { asyncHandler } = require("../middlewares/asyncHandler");

function createCrudRoutes(model) {
  const controller = createCrudController(model);
  const router = Router();

  router.get("/", asyncHandler(controller.list));
  router.get("/:id", asyncHandler(controller.getById));
  router.post("/", asyncHandler(controller.create));
  router.put("/:id", asyncHandler(controller.update));
  router.delete("/:id", asyncHandler(controller.remove));

  return router;
}

module.exports = { createCrudRoutes };