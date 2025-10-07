const PracticeService = require('../services/PracticeService');

class PracticeController {
  constructor() {
    this.practiceService = new PracticeService();
  }

  // Template methods
  getTemplates = async (req, res) => {
    try {
      const { category } = req.query;

      const result = await this.practiceService.getTemplates(category);

      res.json(result);
    } catch (error) {
      console.error('Get practice templates error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };

  getTemplate = async (req, res) => {
    try {
      const { id } = req.params;

      const result = await this.practiceService.getTemplate(id);

      res.json(result);
    } catch (error) {
      console.error('Get practice template error:', error);

      if (error.message === 'Template not found') {
        return res.status(404).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  getRandomPrompt = async (req, res) => {
    try {
      const { id } = req.params;

      const result = await this.practiceService.getRandomPrompt(id);

      res.json(result);
    } catch (error) {
      console.error('Get random prompt error:', error);

      if (error.message.includes('not found') || error.message.includes('no prompts')) {
        return res.status(404).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  // Session methods
  getSessions = async (req, res) => {
    try {
      const { sessionType, startDate, endDate } = req.query;

      const result = await this.practiceService.getSessions(req.user.id, {
        sessionType,
        startDate,
        endDate
      });

      res.json(result);
    } catch (error) {
      console.error('Get practice sessions error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };

  createSession = async (req, res) => {
    try {
      const sessionData = req.body;

      const result = await this.practiceService.createSession(req.user.id, sessionData);

      res.status(201).json(result);
    } catch (error) {
      console.error('Create practice session error:', error);

      if (error.message.includes('Invalid') || error.message.includes('must be')) {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  updateSession = async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const result = await this.practiceService.updateSession(id, req.user.id, updateData);

      res.json(result);
    } catch (error) {
      console.error('Update practice session error:', error);

      if (error.message === 'Practice session not found') {
        return res.status(404).json({ error: error.message });
      }

      if (error.message.includes('Invalid') || error.message.includes('must be')) {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  deleteSession = async (req, res) => {
    try {
      const { id } = req.params;

      const result = await this.practiceService.deleteSession(id, req.user.id);

      res.json(result);
    } catch (error) {
      console.error('Delete practice session error:', error);

      if (error.message === 'Practice session not found') {
        return res.status(404).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };
}

module.exports = PracticeController;