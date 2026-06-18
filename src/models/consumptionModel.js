const prisma = require("../lib/prisma");

function findMany() {
  return prisma.consumption.findMany({
    orderBy: {
      name: "asc",
    },
  });
}

function findById(id) {
  return prisma.consumption.findUnique({
    where: { id },
  });
}

function findActiveByIds(ids) {
  return prisma.consumption.findMany({
    where: {
      id: { in: ids },
      isActive: true,
    },
  });
}

function create(data) {
  return prisma.consumption.create({ data });
}

function update(id, data) {
  return prisma.consumption.update({
    where: { id },
    data,
  });
}

function remove(id) {
  return prisma.consumption.delete({
    where: { id },
  });
}

module.exports = {
  findMany,
  findById,
  findActiveByIds,
  create,
  update,
  remove,
};
