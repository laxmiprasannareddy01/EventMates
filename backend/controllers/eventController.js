
const Event = require("../models/Event");
const User = require("../models/User");

// CREATE EVENT
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      date,
      time,
      location
    } = req.body;

    const event = await Event.create({
      title,
      description,
      category,
      date,
      time,
      location,
      organizer: req.user.id
    });

    res.status(201).json({
      message: "Event created successfully",
      event
    });

  } catch (error) {
    console.log("Event creation error:", error);
    res.status(500).json({
      message: error.message
    });
  }
};

// GET ALL EVENTS
const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });

    res.status(200).json(events);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// JOIN EVENT
const joinEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        message: "Event not found"
      });
    }

    const userId = req.user.id;

    if (event.attendees.some(id => id.toString() === userId)) {
      return res.status(400).json({
        message: "You have already joined this event"
      });
    }

    if (event.attendees.length >= event.maxAttendees) {
      return res.status(400).json({
        message: "Event is full"
      });
    }

    event.attendees.push(userId);
    await event.save();

    res.status(200).json({
      message: "Successfully joined the event",
      event
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET EVENT ATTENDEES
const getEventAttendees = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate("attendees", "name email");

    if (!event) {
      return res.status(404).json({
        message: "Event not found"
      });
    }

    res.status(200).json({
      message: "Event attendees fetched successfully",
      attendees: event.attendees
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GROUP DISCOVERY BY INTEREST
const discoverGroups = async (req, res) => {
  try {
    const { interest } = req.query;

    if (!interest || !interest.trim()) {
      return res.status(400).json({
        message: "Please provide an interest"
      });
    }

    const users = await User.find({
      interests: {
        $regex: interest.trim(),
        $options: "i"
      }
    }).select("name email college interests bio");

    res.status(200).json({
      message: "Groups discovered successfully",
      users
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createEvent,
  getEvents,
  joinEvent,
  getEventAttendees,
  discoverGroups
};
