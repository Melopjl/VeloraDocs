const { crudRepository } = require("../repositories/crudRepository");
const { prisma } = require("../prisma/client");
const { auditLog } = require("../utils/audit");

const adminOnlyModels = new Set(["template", "category", "permission", "auditLog"]);

function ensureAccess(model, auth) {
  if (adminOnlyModels.has(model) && auth.role !== "ADMIN") {
    throw new Error("Apenas administradores podem acessar este recurso");
  }
}

const crudService = {
  async list(model, params, auth) {
    ensureAccess(model, auth);

    let where = {};
    if (model === "project" && auth.role !== "ADMIN") where.ownerId = auth.userId;
    if (model === "document" && auth.role !== "ADMIN") where.authorId = auth.userId;
    if (model === "notification") where.userId = auth.userId;
    if (model === "favorite") where.userId = auth.userId;
    if (model === "user" && auth.role !== "ADMIN") where.id = auth.userId;

    return crudRepository.list(model, { ...params, where });
  },

  async getById(model, id, auth) {
    ensureAccess(model, auth);
    return crudRepository.findById(model, id);
  },

  async create(model, data, auth) {
    ensureAccess(model, auth);
    const payload = { ...data };

    if (model === "project") payload.ownerId = auth.userId;
    if (model === "document") payload.authorId = auth.userId;
    if (model === "favorite") payload.userId = auth.userId;
    if (model === "notification") payload.userId = auth.userId;
    if (model === "share") payload.sharedById = auth.userId;
    if (model === "permission") payload.grantedBy = auth.userId;

    const entity = await crudRepository.create(model, payload);

    if (model === "document") {
      await prisma.documentVersion.create({
        data: {
          documentId: entity.id,
          version: 1,
          content: entity.content,
          createdBy: auth.userId,
        },
      });
    }

    await auditLog({ userId: auth.userId, action: "CREATE", resource: model, resourceId: entity.id, metadata: payload });
    return entity;
  },

  async update(model, id, data, auth) {
    ensureAccess(model, auth);
    const entity = await crudRepository.update(model, id, data);

    if (model === "document") {
      const count = await prisma.documentVersion.count({ where: { documentId: id } });
      await prisma.documentVersion.create({
        data: {
          documentId: id,
          version: count + 1,
          content: entity.content,
          createdBy: auth.userId,
        },
      });
    }

    await auditLog({ userId: auth.userId, action: "UPDATE", resource: model, resourceId: id, metadata: data });
    return entity;
  },

  async remove(model, id, auth) {
    ensureAccess(model, auth);
    await crudRepository.remove(model, id);
    await auditLog({ userId: auth.userId, action: "DELETE", resource: model, resourceId: id });
  },
};

module.exports = { crudService };