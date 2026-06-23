const { prisma } = require("../prisma/client");

function getSearchWhere(model, search) {
  if (!search) return {};
  if (model === "document") return { title: { contains: search, mode: "insensitive" } };
  if (model === "comment") return { content: { contains: search, mode: "insensitive" } };
  return { name: { contains: search, mode: "insensitive" } };
}

const crudRepository = {
  async list(model, { page, pageSize, search, orderBy, order, where }) {
    const delegate = prisma[model];
    const searchWhere = getSearchWhere(model, search);
    const finalWhere = { ...searchWhere, ...(where || {}) };

    const [data, total] = await Promise.all([
      delegate.findMany({
        where: finalWhere,
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: orderBy ? { [orderBy]: order } : { createdAt: order },
      }),
      delegate.count({ where: finalWhere }),
    ]);

    return { data, total };
  },

  findById(model, id) {
    return prisma[model].findUnique({ where: { id } });
  },

  create(model, data) {
    return prisma[model].create({ data });
  },

  update(model, id, data) {
    return prisma[model].update({ where: { id }, data });
  },

  remove(model, id) {
    return prisma[model].delete({ where: { id } });
  },
};

module.exports = { crudRepository };