const ProgressService = require('../services/ProgressService');

class ProgressController {
  constructor() {
    this.progressService = new ProgressService();
  }

  getLogs = async (req, res) => {
    try {
      const { startDate, endDate, activityType } = req.query;

      const result = await this.progressService.getProgressLogs(req.user.id, {
        startDate,
        endDate,
        activityType
      });

      res.json(result);
    } catch (error) {
      console.error('Get progress logs error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };

  createLog = async (req, res) => {
    try {
      const logData = req.body;

      const result = await this.progressService.createProgressLog(req.user.id, logData);

      res.status(201).json(result);
    } catch (error) {
      console.error('Create progress log error:', error);

      if (error.message.includes('required') || error.message.includes('Invalid') || error.message.includes('must be')) {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  updateLog = async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const result = await this.progressService.updateProgressLog(id, req.user.id, updateData);

      res.json(result);
    } catch (error) {
      console.error('Update progress log error:', error);

      if (error.message === 'Progress log not found') {
        return res.status(404).json({ error: error.message });
      }

      if (error.message.includes('must be')) {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  deleteLog = async (req, res) => {
    try {
      const { id } = req.params;

      const result = await this.progressService.deleteProgressLog(id, req.user.id);

      res.json(result);
    } catch (error) {
      console.error('Delete progress log error:', error);

      if (error.message === 'Progress log not found') {
        return res.status(404).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  getSummary = async (req, res) => {
    try {
      const { startDate, endDate } = req.query;

      const result = await this.progressService.getProgressSummary(req.user.id, {
        startDate,
        endDate
      });

      res.json(result);
    } catch (error) {
      console.error('Get progress summary error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };
}

module.exports = ProgressController;