function getRoot(_req, res) {
  res.json({
    message: "Meeting room booking backend is running",
  });
}

function getHealth(_req, res) {
  res.status(200).json({
    status: "ok",
    message: "Server is healthy",
  });
}

module.exports = {
  getRoot,
  getHealth,
};
