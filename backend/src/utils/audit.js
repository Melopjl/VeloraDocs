const { prisma } = require("../prisma/client");

async function auditLog({ userId, action, resource, resourceId, metadata }) {
  await prisma.auditLog.create({
    data: {
      userId: userId || null,
      action,
      resource,
      resourceId: resourceId || null,
      metadata: metadata || undefined,
    },
  });
}

module.exports = { auditLog };