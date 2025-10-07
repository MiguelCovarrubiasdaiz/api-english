const VocabularyRepository = require('../repositories/VocabularyRepository');

class VocabularyService {
  constructor() {
    this.vocabularyRepository = new VocabularyRepository();
  }

  async getVocabulary(userId, filters = {}) {
    const { search, isMastered, needsReview } = filters;

    const vocabulary = await this.vocabularyRepository.findByUserAndFilters(userId, {
      search,
      isMastered,
      needsReview
    });

    return { vocabulary };
  }

  async createWord(userId, wordData) {
    const { word, definition, context, exampleSentenceEnglish, exampleSentenceSpanish, difficultyLevel } = wordData;

    // Validate word data
    this.validateWordData(wordData);

    const vocabulary = await this.vocabularyRepository.createWord({
      userId,
      word,
      definition,
      context,
      exampleSentenceEnglish,
      exampleSentenceSpanish,
      difficultyLevel: difficultyLevel || 1
    });

    return {
      message: 'Vocabulary added successfully',
      vocabulary
    };
  }

  async updateWord(wordId, userId, updateData) {
    // Validate update data
    this.validateWordData(updateData, false);

    const updated = await this.vocabularyRepository.update(wordId, updateData, userId);

    if (!updated) {
      throw new Error('Vocabulary not found');
    }

    return { message: 'Vocabulary updated successfully' };
  }

  async deleteWord(wordId, userId) {
    const deleted = await this.vocabularyRepository.delete(wordId, userId);

    if (!deleted) {
      throw new Error('Vocabulary not found');
    }

    return { message: 'Vocabulary deleted successfully' };
  }

  async reviewWord(wordId, userId, confidence) {
    // Validate confidence level
    if (!confidence || confidence < 1 || confidence > 5) {
      throw new Error('Confidence must be between 1 and 5');
    }

    const result = await this.vocabularyRepository.reviewWord(wordId, userId, confidence);

    if (!result) {
      throw new Error('Vocabulary not found');
    }

    return {
      message: 'Review recorded successfully',
      nextReview: result.nextReview
    };
  }

  async getWordsForReview(userId, limit = 10) {
    const vocabulary = await this.vocabularyRepository.findWordsForReview(userId, limit);

    return { vocabulary };
  }

  async getVocabularyStats(userId) {
    const stats = await this.vocabularyRepository.getVocabularyStats(userId);
    return stats[0] || { total: 0, mastered: 0, needsReview: 0 };
  }

  validateWordData(data, isCreate = true) {
    if (isCreate) {
      if (!data.word?.trim()) {
        throw new Error('Word is required');
      }
      if (!data.definition?.trim()) {
        throw new Error('Definition is required');
      }
    }

    if (data.difficultyLevel && (data.difficultyLevel < 1 || data.difficultyLevel > 5)) {
      throw new Error('Difficulty level must be between 1 and 5');
    }
  }
}

module.exports = VocabularyService;