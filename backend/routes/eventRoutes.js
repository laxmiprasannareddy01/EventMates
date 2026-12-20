
const express = require("express");
const router = express.Router();

const {
  createEvent,
  getEvents,
  joinEvent,
  getEventAttendees,
  discoverGroups
} = require("../controllers/eventController");

const authMiddleware = require("../middleware/authMiddleware");

router.get("/", getEvents);
router.post("/", authMiddleware, createEvent);
router.post("/:id/join", authMiddleware, joinEvent);
router.get("/:id/attendees", getEventAttendees);
router.get("/discover", discoverGroups);

module.exports = router;
