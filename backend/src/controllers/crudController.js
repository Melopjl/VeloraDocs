const { paginationSchema } = require("../validators/commonValidators");
const { crudService } = require("../services/crudService");

function createCrudController(model) {
  return {
    async list(req, res) {
      const params = paginationSchema.parse(req.query);
      const result = await crudService.list(model, params, req.auth);
      return res.json({ ...result, page: params.page, pageSize: params.pageSize });
    },

    async getById(req, res) {
      const item = await crudService.getById(model, req.params.id, req.auth);
      return res.json(item);
    },

    async create(req, res) {
      const item = await crudService.create(model, req.body, req.auth);
      return res.status(201).json(item);
    },

    async update(req, res) {
      const item = await crudService.update(model, req.params.id, req.body, req.auth);
      return res.json(item);
    },

    async remove(req, res) {
      await crudService.remove(model, req.params.id, req.auth);
      return res.status(204).send();
    },
  };
}

module.exports = { createCrudController };