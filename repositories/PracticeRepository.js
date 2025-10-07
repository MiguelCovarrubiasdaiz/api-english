const BaseRepository = require('./BaseRepository');
const { models } = require('../models');
const { Op } = require('sequelize');

class PracticeRepository extends BaseRepository {
  constructor() {
    super(models.PracticeSession);
  }

  async findByUserAndFilters(userId, filters = {}) {
    const whereClause = { userId };

    if (filters.sessionType) {
      whereClause.sessionType = filters.sessionType;
    }

    if (filters.startDate && filters.endDate) {
      whereClause.createdAt = {
        [Op.between]: [new Date(filters.startDate), new Date(filters.endDate)]
      };
    }

    return await this.model.findAll({
      where: whereClause,
      order: [['createdAt', 'DESC']]
    });
  }

  async countSessionsThisWeek(userId, weekStart) {
    return await this.model.count({
      where: {
        userId,
        createdAt: {
          [Op.gte]: weekStart
        }
      }
    });
  }
}

class PracticeTemplateRepository extends BaseRepository {
  constructor() {
    super(models.PracticeTemplate);
  }

  async findByCategory(category) {
    const whereClause = {};
    if (category) {
      whereClause.category = category;
    }

    return await this.model.findAll({
      where: whereClause,
      order: [['category', 'ASC'], ['title', 'ASC']]
    });
  }

  async getRandomPrompt(id) {
    const template = await this.model.findByPk(id);

    if (!template || !template.prompts || template.prompts.length === 0) {
      return null;
    }

    const randomPrompt = template.prompts[Math.floor(Math.random() * template.prompts.length)];

    return {
      prompt: randomPrompt,
      phrases: template.phrases,
      category: template.category
    };
  }
}

module.exports = { PracticeRepository, PracticeTemplateRepository };