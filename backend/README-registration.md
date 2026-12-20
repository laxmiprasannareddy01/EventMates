
# Event Registration Module

## Overview
This module allows students to register for events and manage their registrations.

## Features
- Register for an event.
- Prevent duplicate active registrations.
- Cancel an event registration.
- View user registrations.
- View registration details.
- Track registration status.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/registrations | Register for an event |
| DELETE | /api/registrations/:id | Cancel registration |
| GET | /api/registrations/my/:userId | View user registrations |
| GET | /api/registrations/:id | View registration details |

## Technologies
- Node.js
- Express.js
- MongoDB
- Mongoose

## Registration Status
- registered
- cancelled

## Module Files
- models/Registration.js
- controllers/registrationController.js
- routes/registrationRoutes.js
- middleware/registrationValidation.js
