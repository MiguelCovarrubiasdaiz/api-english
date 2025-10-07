const express = require('express');
const { body, validationResult } = require('express-validator');
const AuthController = require('../controllers/AuthController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();
const authController = new AuthController();

// Validation middleware
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.post('/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('name').trim().isLength({ min: 2 }),
  validateRequest
], authController.register);

router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').exists(),
  validateRequest
], authController.login);

router.get('/me', authMiddleware, authController.getMe);

router.get('/profile', authMiddleware, authController.getProfile);

router.put('/profile', authMiddleware, [
  body('name').optional().trim().isLength({ min: 2 }),
  body('email').optional().isEmail().normalizeEmail(),
  body('weeklyGoalMinutes').optional().isInt({ min: 60, max: 1200 }),
  body('proficiencyLevel').optional().isIn(['beginner', 'elementary', 'intermediate', 'upper_intermediate', 'advanced', 'proficient']),
  body('techStack').optional().isIn(['frontend', 'backend', 'fullstack', 'mobile', 'devops', 'data', 'qa', 'other']),
  body('learningFocus').optional().isIn(['speaking', 'technical', 'interviews', 'presentations', 'writing', 'general']),
  validateRequest
], authController.updateProfile);

router.put('/change-password', authMiddleware, [
  body('currentPassword').exists().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
  validateRequest
], authController.changePassword);

module.exports = router;