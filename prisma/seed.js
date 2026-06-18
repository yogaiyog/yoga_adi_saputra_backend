require("dotenv").config();

const { PrismaClient, BookingStatus } = require("@prisma/client");

const prisma = new PrismaClient();

function atTime(dateString, timeString) {
  return new Date(`${dateString}T${timeString}:00.000Z`);
}

async function main() {
  await prisma.bookingConsumption.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.consumption.deleteMany();
  await prisma.meetingRoom.deleteMany();
  await prisma.unit.deleteMany();

  const [unitEngineering, unitMarketing, unitFinance] = await Promise.all([
    prisma.unit.create({ data: { name: "Engineering" } }),
    prisma.unit.create({ data: { name: "Marketing" } }),
    prisma.unit.create({ data: { name: "Finance" } }),
  ]);

  const [roomGaruda, roomMerapi, roomBromo] = await Promise.all([
    prisma.meetingRoom.create({
      data: { name: "Garuda Room", capacity: 12, isActive: true },
    }),
    prisma.meetingRoom.create({
      data: { name: "Merapi Room", capacity: 8, isActive: true },
    }),
    prisma.meetingRoom.create({
      data: { name: "Bromo Room", capacity: 20, isActive: false },
    }),
  ]);

  const [coffeeBreak, lunchBox, snackBox] = await Promise.all([
    prisma.consumption.create({
      data: { name: "Coffee Break", price: 25000, isActive: true },
    }),
    prisma.consumption.create({
      data: { name: "Lunch Box", price: 50000, isActive: true },
    }),
    prisma.consumption.create({
      data: { name: "Snack Box", price: 15000, isActive: true },
    }),
  ]);

  const bookingOne = await prisma.booking.create({
    data: {
      unitId: unitEngineering.id,
      roomId: roomGaruda.id,
      meetingDate: new Date("2026-06-20T00:00:00.000Z"),
      startTime: atTime("2026-06-20", "09:00"),
      endTime: atTime("2026-06-20", "11:00"),
      participantQty: 8,
      consumptionFee: 600000,
      status: BookingStatus.APPROVED,
      consumptions: {
        create: [
          { consumptionId: coffeeBreak.id },
          { consumptionId: lunchBox.id },
        ],
      },
    },
    include: {
      consumptions: true,
    },
  });

  const bookingTwo = await prisma.booking.create({
    data: {
      unitId: unitMarketing.id,
      roomId: roomMerapi.id,
      meetingDate: new Date("2026-06-21T00:00:00.000Z"),
      startTime: atTime("2026-06-21", "13:00"),
      endTime: atTime("2026-06-21", "15:00"),
      participantQty: 6,
      consumptionFee: 240000,
      status: BookingStatus.APPROVED,
      consumptions: {
        create: [
          { consumptionId: coffeeBreak.id },
          { consumptionId: snackBox.id },
        ],
      },
    },
    include: {
      consumptions: true,
    },
  });

  console.log("Seed completed");
  console.log({
    units: [unitEngineering.name, unitMarketing.name, unitFinance.name],
    rooms: [roomGaruda.name, roomMerapi.name, roomBromo.name],
    bookings: [bookingOne.id, bookingTwo.id],
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
