const BaseRepository = require('./BaseRepository');
const { models } = require('../models');
const { Op } = require('sequelize');

class VocabularyRepository extends BaseRepository {
  constructor() {
    super(models.Vocabulary);
  }

  async findByUserAndFilters(userId, filters = {}) {
    const whereClause = { userId };

    if (filters.search) {
      whereClause[Op.or] = [
        { word: { [Op.like]: `%${filters.search}%` } },
        { definition: { [Op.like]: `%${filters.search}%` } },
        { context: { [Op.like]: `%${filters.search}%` } }
      ];
    }

    if (filters.isMastered !== undefined) {
      whereClause.isMastered = filters.isMastered === 'true';
    }

    if (filters.needsReview === 'true') {
      whereClause.nextReviewDate = {
        [Op.lte]: new Date()
      };
      whereClause.isMastered = false;
    }

    return await this.model.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']]
    });
  }

  async findWordsForReview(userId, limit = 10) {
    return await this.model.findAll({
      where: {
        userId,
        isMastered: false,
        nextReviewDate: {
          [Op.lte]: new Date()
        }
      },
      order: [['nextReviewDate', 'ASC']],
      limit: parseInt(limit)
    });
  }

  async createWord(wordData) {
    const nextReviewDate = new Date();
    nextReviewDate.setDate(nextReviewDate.getDate() + 1);

    return await this.model.create({
      ...wordData,
      nextReviewDate
    });
  }

  async reviewWord(id, userId, confidence) {
    const vocabulary = await this.model.findOne({
      where: { id, userId }
    });

    if (!vocabulary) {
      return null;
    }

    let intervalDays;
    if (confidence >= 4) {
      intervalDays = Math.min(vocabulary.timesReviewed * 2 + 1, 30);
    } else if (confidence >= 3) {
      intervalDays = Math.max(vocabulary.timesReviewed, 1);
    } else {
      intervalDays = 1;
    }

    const nextReviewDate = new Date();
    nextReviewDate.setDate(nextReviewDate.getDate() + intervalDays);

    const isMastered = confidence >= 4 && vocabulary.timesReviewed >= 5;

    await vocabulary.update({
      timesReviewed: vocabulary.timesReviewed + 1,
      nextReviewDate: isMastered ? null : nextReviewDate,
      isMastered
    });

    return {
      nextReview: isMastered ? 'Mastered!' : nextReviewDate,
      isMastered
    };
  }

  async getVocabularyStats(userId) {
    return await this.model.findAll({
      where: { userId },
      attributes: [
        [models.sequelize.fn('COUNT', models.sequelize.col('id')), 'total'],
        [models.sequelize.fn('SUM', models.sequelize.literal('CASE WHEN isMastered = 1 THEN 1 ELSE 0 END')), 'mastered'],
        [models.sequelize.fn('SUM', models.sequelize.literal('CASE WHEN nextReviewDate <= CURDATE() AND isMastered = 0 THEN 1 ELSE 0 END')), 'needsReview']
      ],
      raw: true
    });
  }
}

module.exports = VocabularyRepository;