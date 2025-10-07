const VocabularyService = require('../services/VocabularyService');

class VocabularyController {
  constructor() {
    this.vocabularyService = new VocabularyService();
  }

  getWords = async (req, res) => {
    try {
      const { search, isMastered, needsReview } = req.query;

      const result = await this.vocabularyService.getVocabulary(req.user.id, {
        search,
        isMastered,
        needsReview
      });

      res.json(result);
    } catch (error) {
      console.error('Get vocabulary error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };

  createWord = async (req, res) => {
    try {
      const wordData = req.body;

      const result = await this.vocabularyService.createWord(req.user.id, wordData);

      res.status(201).json(result);
    } catch (error) {
      console.error('Create vocabulary error:', error);

      if (error.message.includes('required') || error.message.includes('must be')) {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  updateWord = async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const result = await this.vocabularyService.updateWord(id, req.user.id, updateData);

      res.json(result);
    } catch (error) {
      console.error('Update vocabulary error:', error);

      if (error.message === 'Vocabulary not found') {
        return res.status(404).json({ error: error.message });
      }

      if (error.message.includes('must be')) {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  deleteWord = async (req, res) => {
    try {
      const { id } = req.params;

      const result = await this.vocabularyService.deleteWord(id, req.user.id);

      res.json(result);
    } catch (error) {
      console.error('Delete vocabulary error:', error);

      if (error.message === 'Vocabulary not found') {
        return res.status(404).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  reviewWord = async (req, res) => {
    try {
      const { id } = req.params;
      const { confidence } = req.body;

      const result = await this.vocabularyService.reviewWord(id, req.user.id, confidence);

      res.json(result);
    } catch (error) {
      console.error('Review vocabulary error:', error);

      if (error.message === 'Vocabulary not found') {
        return res.status(404).json({ error: error.message });
      }

      if (error.message.includes('Confidence')) {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  getReviewWords = async (req, res) => {
    try {
      const { limit = 10 } = req.query;

      const result = await this.vocabularyService.getWordsForReview(req.user.id, limit);

      res.json(result);
    } catch (error) {
      console.error('Get review vocabulary error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };
}

module.exports = VocabularyController;