
const express = require('express');

const router = express.Router();

const {
  registerForEvent,
  cancelRegistration,
  getMyRegistrations,
  getRegistrationById
} = require('../controllers/registrationController');

const validateRegistration = require('../middleware/registrationValidation');

// Register for an event
router.post(
  '/',
  validateRegistration,
  registerForEvent
);

// Cancel a registration
router.delete('/:id', cancelRegistration);

// Get all registrations of a user
router.get('/my/:userId', getMyRegistrations);

// Get registration details
router.get('/:id', getRegistrationById);

module.exports = router;
