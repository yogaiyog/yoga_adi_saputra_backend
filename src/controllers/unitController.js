const asyncHandler = require("../middleware/asyncHandler");
const unitModel = require("../models/unitModel");
const { createHttpError } = require("../utils/httpError");
const { requireString } = require("../utils/validators");

const getUnits = asyncHandler(async (_req, res) => {
  const units = await unitModel.findMany();
  res.status(200).json(units);
});

const getUnitById = asyncHandler(async (req, res) => {
  const unit = await unitModel.findById(req.params.id, {
    bookings: true,
  });

  if (!unit) {
    throw createHttpError(404, "Unit not found");
  }

  res.status(200).json(unit);
});

const createUnit = asyncHandler(async (req, res) => {
  const name = requireString(req.body.name, "name");
  const unit = await unitModel.create({ name });
  res.status(201).json(unit);
});

const updateUnit = asyncHandler(async (req, res) => {
  const name = requireString(req.body.name, "name");
  const unit = await unitModel.update(req.params.id, { name });
  res.status(200).json(unit);
});

const deleteUnit = asyncHandler(async (req, res) => {
  await unitModel.remove(req.params.id);
  res.status(200).json({
    message: "Unit deleted",
  });
});

module.exports = {
  getUnits,
  getUnitById,
  createUnit,
  updateUnit,
  deleteUnit,
};
