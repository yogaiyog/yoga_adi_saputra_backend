const express = require("express");
const meetingRoomController = require("../controllers/meetingRoomController");

const router = express.Router();

router.get("/", meetingRoomController.getMeetingRooms);
router.get("/:id", meetingRoomController.getMeetingRoomById);
router.post("/", meetingRoomController.createMeetingRoom);
router.put("/:id", meetingRoomController.updateMeetingRoom);
router.delete("/:id", meetingRoomController.deleteMeetingRoom);

module.exports = router;
