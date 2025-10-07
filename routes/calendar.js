const express = require('express');
const { body, validationResult } = require('express-validator');
const CalendarController = require('../controllers/CalendarController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();
const calendarController = new CalendarController();

router.use(authMiddleware);

// Validation middleware
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.get('/', calendarController.getEvents);

router.post('/', [
  body('title').trim().isLength({ min: 1 }),
  body('eventType').isIn(['class', 'study', 'practice']),
  body('description').optional().trim(),
  body('isRecurring').optional().isBoolean(),
  body('recurrencePattern').optional().custom((value, { req }) => {
    if (!value || value === '') return true; // Permite vacío
    return ['daily', 'weekly', 'monthly'].includes(value);
  }),
  validateRequest
], calendarController.createEvent);

router.put('/:id', [
  body('title').optional().trim().isLength({ min: 1 }),
  body('eventType').optional().isIn(['class', 'study', 'practice']),
  body('startDatetime').optional().isISO8601(),
  body('endDatetime').optional().isISO8601(),
  body('description').optional().trim(),
  body('isRecurring').optional().isBoolean(),
  body('recurrencePattern').optional().custom((value, { req }) => {
    if (!value || value === '') return true; // Permite vacío
    return ['daily', 'weekly', 'monthly'].includes(value);
  }),
  validateRequest
], calendarController.updateEvent);

router.delete('/:id', calendarController.deleteEvent);

module.exports = router;