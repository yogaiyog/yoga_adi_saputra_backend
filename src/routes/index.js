const express = require("express");
const healthController = require("../controllers/healthController");
const unitRoutes = require("./unitRoutes");
const meetingRoomRoutes = require("./meetingRoomRoutes");
const consumptionRoutes = require("./consumptionRoutes");
const bookingRoutes = require("./bookingRoutes");

const router = express.Router();

router.get("/", healthController.getRoot);
router.get("/api/health", healthController.getHealth);
router.use("/api/units", unitRoutes);
router.use("/api/meeting-rooms", meetingRoomRoutes);
router.use("/api/consumptions", consumptionRoutes);
router.use("/api/bookings", bookingRoutes);

module.exports = router;
