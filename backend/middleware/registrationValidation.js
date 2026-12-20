
const validateRegistration = (req, res, next) => {
  const { user, event } = req.body;

  // Check whether user ID is provided
  if (!user) {
    return res.status(400).json({
      success: false,
      message: 'User ID is required'
    });
  }

  // Check whether event ID is provided
  if (!event) {
    return res.status(400).json({
      success: false,
      message: 'Event ID is required'
    });
  }

  // Check whether IDs are valid MongoDB ObjectIds
  const mongoose = require('mongoose');

  if (!mongoose.Types.ObjectId.isValid(user)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid user ID'
    });
  }

  if (!mongoose.Types.ObjectId.isValid(event)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid event ID'
    });
  }

  next();
};

module.exports = validateRegistration;
