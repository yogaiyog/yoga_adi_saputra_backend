const asyncHandler = require("../middleware/asyncHandler");
const meetingRoomModel = require("../models/meetingRoomModel");
const { createHttpError } = require("../utils/httpError");
const {
  parseBoolean,
  parsePositiveInt,
  requireString,
} = require("../utils/validators");

const getMeetingRooms = asyncHandler(async (_req, res) => {
  const rooms = await meetingRoomModel.findMany();
  res.status(200).json(rooms);
});

const getMeetingRoomById = asyncHandler(async (req, res) => {
  const room = await meetingRoomModel.findById(req.params.id, {
    bookings: true,
  });

  if (!room) {
    throw createHttpError(404, "Meeting room not found");
  }

  res.status(200).json(room);
});

const createMeetingRoom = asyncHandler(async (req, res) => {
  const name = requireString(req.body.name, "name");
  const capacity = parsePositiveInt(req.body.capacity, "capacity");
  const isActive =
    req.body.isActive === undefined
      ? true
      : parseBoolean(req.body.isActive, "isActive");

  const room = await meetingRoomModel.create({ name, capacity, isActive });
  res.status(201).json(room);
});

const updateMeetingRoom = asyncHandler(async (req, res) => {
  const name = requireString(req.body.name, "name");
  const capacity = parsePositiveInt(req.body.capacity, "capacity");
  const isActive =
    req.body.isActive === undefined
      ? true
      : parseBoolean(req.body.isActive, "isActive");

  const room = await meetingRoomModel.update(req.params.id, {
    name,
    capacity,
    isActive,
  });

  res.status(200).json(room);
});

const deleteMeetingRoom = asyncHandler(async (req, res) => {
  await meetingRoomModel.remove(req.params.id);
  res.status(200).json({
    message: "Meeting room deleted",
  });
});

module.exports = {
  getMeetingRooms,
  getMeetingRoomById,
  createMeetingRoom,
  updateMeetingRoom,
  deleteMeetingRoom,
};
