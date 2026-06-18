const asyncHandler = require("../middleware/asyncHandler");
const consumptionModel = require("../models/consumptionModel");
const { createHttpError } = require("../utils/httpError");
const {
  parseBoolean,
  parsePositiveInt,
  requireString,
} = require("../utils/validators");

const getConsumptions = asyncHandler(async (_req, res) => {
  const consumptions = await consumptionModel.findMany();
  res.status(200).json(consumptions);
});

const getConsumptionById = asyncHandler(async (req, res) => {
  const consumption = await consumptionModel.findById(req.params.id);

  if (!consumption) {
    throw createHttpError(404, "Consumption not found");
  }

  res.status(200).json(consumption);
});

const createConsumption = asyncHandler(async (req, res) => {
  const name = requireString(req.body.name, "name");
  const price = parsePositiveInt(req.body.price, "price");
  const isActive =
    req.body.isActive === undefined
      ? true
      : parseBoolean(req.body.isActive, "isActive");

  const consumption = await consumptionModel.create({ name, price, isActive });
  res.status(201).json(consumption);
});

const updateConsumption = asyncHandler(async (req, res) => {
  const name = requireString(req.body.name, "name");
  const price = parsePositiveInt(req.body.price, "price");
  const isActive =
    req.body.isActive === undefined
      ? true
      : parseBoolean(req.body.isActive, "isActive");

  const consumption = await consumptionModel.update(req.params.id, {
    name,
    price,
    isActive,
  });

  res.status(200).json(consumption);
});

const deleteConsumption = asyncHandler(async (req, res) => {
  await consumptionModel.remove(req.params.id);
  res.status(200).json({
    message: "Consumption deleted",
  });
});

module.exports = {
  getConsumptions,
  getConsumptionById,
  createConsumption,
  updateConsumption,
  deleteConsumption,
};
