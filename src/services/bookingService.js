const { BookingStatus } = require("@prisma/client");
const bookingModel = require("../models/bookingModel");
const unitModel = require("../models/unitModel");
const meetingRoomModel = require("../models/meetingRoomModel");
const consumptionModel = require("../models/consumptionModel");
const { createHttpError } = require("../utils/httpError");
const {
  normalizeMeetingDate,
  normalizeConsumptionIds,
  parseDate,
  parsePositiveInt,
  requireString,
} = require("../utils/validators");

async function buildBookingPayload(body) {
  const unitId = requireString(body.unitId, "unitId");
  const roomId = requireString(body.roomId, "roomId");
  const meetingDate = normalizeMeetingDate(body.meetingDate);
  const startTime = parseDate(body.startTime, "startTime");
  const endTime = parseDate(body.endTime, "endTime");
  const participantQty = parsePositiveInt(body.participantQty, "participantQty");
  const status = BookingStatus.APPROVED;
  const consumptionIds = normalizeConsumptionIds(body.consumptionIds);

  if (startTime >= endTime) {
    throw createHttpError(400, "startTime must be earlier than endTime");
  }

  const room = await meetingRoomModel.findById(roomId);

  if (!room) {
    throw createHttpError(404, "Meeting room not found");
  }

  if (!room.isActive) {
    throw createHttpError(400, "Meeting room is not active");
  }

  if (participantQty > room.capacity) {
    throw createHttpError(400, "participantQty exceeds room capacity");
  }

  const unit = await unitModel.findById(unitId);

  if (!unit) {
    throw createHttpError(404, "Unit not found");
  }

  const consumptions = consumptionIds.length
    ? await consumptionModel.findActiveByIds(consumptionIds)
    : [];

  if (consumptions.length !== consumptionIds.length) {
    throw createHttpError(400, "One or more consumptions are invalid or inactive");
  }

  const consumptionFee = consumptions.reduce(
    (total, consumption) => total + consumption.price * participantQty,
    0
  );

  return {
    unitId,
    roomId,
    meetingDate,
    startTime,
    endTime,
    participantQty,
    consumptionIds,
    consumptionFee,
    status,
  };
}

async function ensureNoBookingConflict(payload) {
  const conflictingBooking = await bookingModel.findConflictingBooking({
    roomId: payload.roomId,
    meetingDate: payload.meetingDate,
    startTime: payload.startTime,
    endTime: payload.endTime,
    excludeBookingId: payload.excludeBookingId,
    status: [BookingStatus.APPROVED],
  });

  if (conflictingBooking) {
    throw createHttpError(409, "Booking schedule conflicts with another booking");
  }
}

async function getBookings(query) {
  const where = {
    roomId: query.roomId || undefined,
    unitId: query.unitId || undefined,
    status: query.status || undefined,
    meetingDate: query.meetingDate
      ? normalizeMeetingDate(query.meetingDate)
      : undefined,
  };

  return bookingModel.findMany(where);
}

async function createBooking(body) {
  const payload = await buildBookingPayload(body);
  await ensureNoBookingConflict(payload);

  return bookingModel.create({
    unitId: payload.unitId,
    roomId: payload.roomId,
    meetingDate: payload.meetingDate,
    startTime: payload.startTime,
    endTime: payload.endTime,
    participantQty: payload.participantQty,
    consumptionFee: payload.consumptionFee,
    status: payload.status,
    consumptions: {
      create: payload.consumptionIds.map((consumptionId) => ({
        consumptionId,
      })),
    },
  });
}

async function updateBooking(id, body) {
  const existingBooking = await bookingModel.findRawById(id);

  if (!existingBooking) {
    throw createHttpError(404, "Booking not found");
  }

  const payload = await buildBookingPayload(body);
  await ensureNoBookingConflict({
    ...payload,
    excludeBookingId: id,
  });

  return bookingModel.update(id, {
    unitId: payload.unitId,
    roomId: payload.roomId,
    meetingDate: payload.meetingDate,
    startTime: payload.startTime,
    endTime: payload.endTime,
    participantQty: payload.participantQty,
    consumptionFee: payload.consumptionFee,
    status: payload.status,
    consumptions: {
      create: payload.consumptionIds.map((consumptionId) => ({
        consumptionId,
      })),
    },
  });
}

async function deleteBooking(id) {
  return bookingModel.remove(id);
}

module.exports = {
  getBookings,
  createBooking,
  updateBooking,
  deleteBooking,
};
