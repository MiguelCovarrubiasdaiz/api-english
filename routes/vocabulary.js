const express = require('express');
const { body, validationResult } = require('express-validator');
const VocabularyController = require('../controllers/VocabularyController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();
const vocabularyController = new VocabularyController();

router.use(authMiddleware);

// Validation middleware
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.get('/', vocabularyController.getWords);

router.post('/', [
  body('word').trim().isLength({ min: 1 }),
  body('definition').trim().isLength({ min: 1 }),
  body('context').optional().trim(),
  body('difficultyLevel').optional().isInt({ min: 1, max: 5 }),
  validateRequest
], vocabularyController.createWord);

router.put('/:id', [
  body('word').optional().trim().isLength({ min: 1 }),
  body('definition').optional().trim().isLength({ min: 1 }),
  body('context').optional().trim(),
  body('difficultyLevel').optional().isInt({ min: 1, max: 5 }),
  validateRequest
], vocabularyController.updateWord);

router.delete('/:id', vocabularyController.deleteWord);

router.post('/:id/review', [
  body('confidence').isInt({ min: 1, max: 5 }),
  validateRequest
], vocabularyController.reviewWord);

router.get('/review', vocabularyController.getReviewWords);

module.exports = router;