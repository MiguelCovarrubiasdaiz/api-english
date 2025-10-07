const express = require('express');
const { body, validationResult } = require('express-validator');
const PracticeController = require('../controllers/PracticeController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();
const practiceController = new PracticeController();

// Validation middleware
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Template routes (public)
router.get('/templates', practiceController.getTemplates);
router.get('/templates/:id', practiceController.getTemplate);
router.get('/templates/:id/random-prompt', practiceController.getRandomPrompt);

// Session routes (protected)
router.use(authMiddleware);

router.get('/sessions', practiceController.getSessions);

router.post('/sessions', [
  body('sessionType').isIn(['interview', 'daily_standup', 'presentation', 'conversation']),
  body('prompt').optional().trim(),
  body('response').optional().trim(),
  body('durationMinutes').optional().isInt({ min: 1 }),
  body('confidenceLevel').optional().isInt({ min: 1, max: 5 }),
  body('notes').optional().trim(),
  validateRequest
], practiceController.createSession);

router.put('/sessions/:id', [
  body('sessionType').optional().isIn(['interview', 'daily_standup', 'presentation', 'conversation']),
  body('prompt').optional().trim(),
  body('response').optional().trim(),
  body('durationMinutes').optional().isInt({ min: 1 }),
  body('confidenceLevel').optional().isInt({ min: 1, max: 5 }),
  body('notes').optional().trim(),
  validateRequest
], practiceController.updateSession);

router.delete('/sessions/:id', practiceController.deleteSession);

module.exports = router;