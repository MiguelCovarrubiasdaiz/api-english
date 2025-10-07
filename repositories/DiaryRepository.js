const BaseRepository = require('./BaseRepository');
const { models } = require('../models');
const { Op } = require('sequelize');

class DiaryRepository extends BaseRepository {
  constructor() {
    super(models.DiaryEntry);
  }

  async findByUserAndFilters(userId, filters = {}) {
    const whereClause = { userId };

    if (filters.startDate && filters.endDate) {
      whereClause.entryDate = {
        [Op.between]: [filters.startDate, filters.endDate]
      };
    }

    if (filters.search) {
      whereClause[Op.or] = [
        { title: { [Op.like]: `%${filters.search}%` } },
        { content: { [Op.like]: `%${filters.search}%` } }
      ];
    }

    return await this.model.findAll({
      where: whereClause,
      order: [['entryDate', 'DESC'], ['createdAt', 'DESC']]
    });
  }

  async findUserEntry(id, userId) {
    return await this.model.findOne({
      where: { id, userId }
    });
  }

  async getEntriesForExport(userId, startDate, endDate) {
    const whereClause = { userId };

    if (startDate && endDate) {
      whereClause.entryDate = {
        [Op.between]: [startDate, endDate]
      };
    }

    return await this.model.findAll({
      where: whereClause,
      order: [['entryDate', 'ASC']],
      attributes: ['title', 'content', 'entryDate', 'wordCount']
    });
  }

  async countEntriesThisWeek(userId, weekStart) {
    return await this.model.count({
      where: {
        userId,
        entryDate: {
          [Op.gte]: weekStart
        }
      }
    });
  }
}

module.exports = DiaryRepository;