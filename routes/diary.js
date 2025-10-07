const express = require('express');
const { body, validationResult } = require('express-validator');
const DiaryController = require('../controllers/DiaryController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();
const diaryController = new DiaryController();

router.use(authMiddleware);

// Validation middleware
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.get('/', diaryController.getEntries);

router.get('/export/pdf', diaryController.exportToPdf);

router.get('/:id', diaryController.getEntry);

router.post('/', [
  body('content').trim().isLength({ min: 1 }),
  body('title').optional().trim(),
  body('entryDate').isDate(),
  validateRequest
], diaryController.createEntry);

router.put('/:id', [
  body('content').optional().trim().isLength({ min: 1 }),
  body('title').optional().trim(),
  body('entryDate').optional().isDate(),
  validateRequest
], diaryController.updateEntry);

router.delete('/:id', diaryController.deleteEntry);

module.exports = router;