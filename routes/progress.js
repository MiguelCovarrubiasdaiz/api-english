const express = require('express');
const { body, validationResult } = require('express-validator');
const ProgressController = require('../controllers/ProgressController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();
const progressController = new ProgressController();

router.use(authMiddleware);

// Validation middleware
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.get('/', progressController.getLogs);

router.post('/', [
  body('activityType').isIn(['listening', 'speaking', 'reading', 'writing']),
  body('description').trim().isLength({ min: 1 }),
  body('durationMinutes').isInt({ min: 1 }),
  body('date').isDate(),
  body('notes').optional().trim(),
  validateRequest
], progressController.createLog);

router.put('/:id', [
  body('activityType').optional().isIn(['listening', 'speaking', 'reading', 'writing']),
  body('description').optional().trim().isLength({ min: 1 }),
  body('durationMinutes').optional().isInt({ min: 1 }),
  body('date').optional().isDate(),
  body('notes').optional().trim(),
  validateRequest
], progressController.updateLog);

router.delete('/:id', progressController.deleteLog);

router.get('/summary', progressController.getSummary);

module.exports = router;