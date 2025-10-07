const express = require('express');
const StatsController = require('../controllers/StatsController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();
const statsController = new StatsController();

router.use(authMiddleware);

router.get('/dashboard', statsController.getDashboard);

router.get('/progress-history', statsController.getProgressHistory);

router.get('/vocabulary-growth', statsController.getVocabularyGrowth);

router.get('/activity-distribution', statsController.getActivityDistribution);

module.exports = router;