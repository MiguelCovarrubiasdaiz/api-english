const StatsService = require('../services/StatsService');

class StatsController {
  constructor() {
    this.statsService = new StatsService();
  }

  getDashboard = async (req, res) => {
    try {
      const result = await this.statsService.getDashboardStats(req.user.id);

      res.json(result);
    } catch (error) {
      console.error('Get dashboard stats error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };

  getProgressHistory = async (req, res) => {
    try {
      const { weeks = 8 } = req.query;

      const result = await this.statsService.getProgressHistory(req.user.id, weeks);

      res.json(result);
    } catch (error) {
      console.error('Get progress history error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };

  getVocabularyGrowth = async (req, res) => {
    try {
      const { months = 6 } = req.query;

      const result = await this.statsService.getVocabularyGrowth(req.user.id, months);

      res.json(result);
    } catch (error) {
      console.error('Get vocabulary growth error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };

  getActivityDistribution = async (req, res) => {
    try {
      const { startDate, endDate } = req.query;

      const result = await this.statsService.getActivityDistribution(req.user.id, {
        startDate,
        endDate
      });

      res.json(result);
    } catch (error) {
      console.error('Get activity distribution error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };
}

module.exports = StatsController;