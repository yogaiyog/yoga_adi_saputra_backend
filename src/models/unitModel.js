const prisma = require("../lib/prisma");

function findMany() {
  return prisma.unit.findMany({
    orderBy: {
      name: "asc",
    },
  });
}

function findById(id, include) {
  return prisma.unit.findUnique({
    where: { id },
    include,
  });
}

function create(data) {
  return prisma.unit.create({ data });
}

function update(id, data) {
  return prisma.unit.update({
    where: { id },
    data,
  });
}

function remove(id) {
  return prisma.unit.delete({
    where: { id },
  });
}

module.exports = {
  findMany,
  findById,
  create,
  update,
  remove,
};
