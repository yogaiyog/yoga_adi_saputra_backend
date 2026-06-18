const { createHttpError } = require("./httpError");

function parseDate(value, fieldName) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw createHttpError(400, `${fieldName} must be a valid date`);
  }

  return date;
}

function normalizeMeetingDate(value) {
  const date = parseDate(value, "meetingDate");

  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  );
}

function parsePositiveInt(value, fieldName) {
  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed < 0) {
    throw createHttpError(400, `${fieldName} must be a non-negative integer`);
  }

  return parsed;
}

function requireString(value, fieldName) {
  if (typeof value !== "string" || value.trim() === "") {
    throw createHttpError(400, `${fieldName} is required`);
  }

  return value.trim();
}

function parseBoolean(value, fieldName) {
  if (typeof value === "boolean") {
    return value;
  }

  if (value === "true") {
    return true;
  }

  if (value === "false") {
    return false;
  }

  throw createHttpError(400, `${fieldName} must be a boolean`);
}

function normalizeConsumptionIds(consumptionIds) {
  if (consumptionIds === undefined) {
    return [];
  }

  if (!Array.isArray(consumptionIds)) {
    throw createHttpError(400, "consumptionIds must be an array");
  }

  return [
    ...new Set(consumptionIds.map((id) => requireString(id, "consumptionId"))),
  ];
}

module.exports = {
  parseDate,
  normalizeMeetingDate,
  parsePositiveInt,
  requireString,
  parseBoolean,
  normalizeConsumptionIds,
};
