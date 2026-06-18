const prisma = require("../lib/prisma");

function findMany() {
  return prisma.meetingRoom.findMany({
    orderBy: {
      name: "asc",
    },
  });
}

function findById(id, include) {
  return prisma.meetingRoom.findUnique({
    where: { id },
    include,
  });
}

function create(data) {
  return prisma.meetingRoom.create({ data });
}

function update(id, data) {
  return prisma.meetingRoom.update({
    where: { id },
    data,
  });
}

function remove(id) {
  return prisma.meetingRoom.delete({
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
