const asyncHandler = require("../middleware/asyncHandler");
const bookingModel = require("../models/bookingModel");
const bookingService = require("../services/bookingService");
const { createHttpError } = require("../utils/httpError");

const getBookings = asyncHandler(async (req, res) => {
  const bookings = await bookingService.getBookings(req.query);
  res.status(200).json(bookings);
});

const getBookingById = asyncHandler(async (req, res) => {
  const booking = await bookingModel.findById(req.params.id);

  if (!booking) {
    throw createHttpError(404, "Booking not found");
  }

  res.status(200).json(booking);
});

const createBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.createBooking(req.body);
  res.status(201).json(booking);
});

const updateBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.updateBooking(req.params.id, req.body);
  res.status(200).json(booking);
});

const deleteBooking = asyncHandler(async (req, res) => {
  await bookingService.deleteBooking(req.params.id);
  res.status(200).json({
    message: "Booking deleted",
  });
});

module.exports = {
  getBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
};
