const prisma = require("../lib/prisma");

const bookingInclude = {
  unit: true,
  room: true,
  consumptions: {
    include: {
      consumption: true,
    },
  },
};

function findMany(where) {
  return prisma.booking.findMany({
    where,
    include: bookingInclude,
    orderBy: [{ meetingDate: "asc" }, { startTime: "asc" }],
  });
}

function findById(id) {
  return prisma.booking.findUnique({
    where: { id },
    include: bookingInclude,
  });
}

function findRawById(id) {
  return prisma.booking.findUnique({
    where: { id },
  });
}

function findConflictingBooking({ roomId, meetingDate, startTime, endTime, excludeBookingId, status }) {
  return prisma.booking.findFirst({
    where: {
      roomId,
      meetingDate,
      id: excludeBookingId
        ? {
            not: excludeBookingId,
          }
        : undefined,
      status: {
        in: status,
      },
      startTime: {
        lt: endTime,
      },
      endTime: {
        gt: startTime,
      },
    },
  });
}

function create(data) {
  return prisma.booking.create({
    data,
    include: bookingInclude,
  });
}

function update(id, data) {
  return prisma.$transaction(async (tx) => {
    await tx.bookingConsumption.deleteMany({
      where: { bookingId: id },
    });

    return tx.booking.update({
      where: { id },
      data,
      include: bookingInclude,
    });
  });
}

function remove(id) {
  return prisma.$transaction(async (tx) => {
    await tx.bookingConsumption.deleteMany({
      where: { bookingId: id },
    });

    return tx.booking.delete({
      where: { id },
    });
  });
}

module.exports = {
  bookingInclude,
  findMany,
  findById,
  findRawById,
  findConflictingBooking,
  create,
  update,
  remove,
};
