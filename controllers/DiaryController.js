const DiaryService = require('../services/DiaryService');

class DiaryController {
  constructor() {
    this.diaryService = new DiaryService();
  }

  getEntries = async (req, res) => {
    try {
      const { startDate, endDate, search } = req.query;

      const result = await this.diaryService.getEntries(req.user.id, {
        startDate,
        endDate,
        search
      });

      res.json(result);
    } catch (error) {
      console.error('Get diary entries error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };

  getEntry = async (req, res) => {
    try {
      const { id } = req.params;

      const result = await this.diaryService.getEntry(id, req.user.id);

      res.json(result);
    } catch (error) {
      console.error('Get diary entry error:', error);

      if (error.message === 'Diary entry not found') {
        return res.status(404).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  createEntry = async (req, res) => {
    try {
      const entryData = req.body;

      const result = await this.diaryService.createEntry(req.user.id, entryData);

      res.status(201).json(result);
    } catch (error) {
      console.error('Create diary entry error:', error);

      if (error.message.includes('required') || error.message.includes('Invalid')) {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  updateEntry = async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const result = await this.diaryService.updateEntry(id, req.user.id, updateData);

      res.json(result);
    } catch (error) {
      console.error('Update diary entry error:', error);

      if (error.message === 'Diary entry not found') {
        return res.status(404).json({ error: error.message });
      }

      if (error.message.includes('Invalid')) {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  deleteEntry = async (req, res) => {
    try {
      const { id } = req.params;

      const result = await this.diaryService.deleteEntry(id, req.user.id);

      res.json(result);
    } catch (error) {
      console.error('Delete diary entry error:', error);

      if (error.message === 'Diary entry not found') {
        return res.status(404).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  exportToPdf = async (req, res) => {
    try {
      const { startDate, endDate } = req.query;

      const result = await this.diaryService.getEntriesForExport(req.user.id, {
        startDate,
        endDate
      });

      res.json(result);
    } catch (error) {
      console.error('Export diary entries error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };
}

module.exports = DiaryController;