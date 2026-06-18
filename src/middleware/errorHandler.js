function errorHandler(error, _req, res, _next) {
  console.error(error);

  if (error.statusCode) {
    return res.status(error.statusCode).json({
      message: error.message,
    });
  }

  if (error.code === "P2002") {
    return res.status(409).json({
      message: "Data already exists",
    });
  }

  if (error.code === "P2003") {
    return res.status(400).json({
      message: "Cannot process related data",
    });
  }

  if (error.code === "P2025") {
    return res.status(404).json({
      message: "Data not found",
    });
  }

  return res.status(500).json({
    message: "Internal server error",
  });
}

module.exports = errorHandler;
