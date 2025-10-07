const BaseRepository = require('./BaseRepository');
const { models } = require('../models');
const { Op } = require('sequelize');

class ProgressRepository extends BaseRepository {
  constructor() {
    super(models.ProgressLog);
  }

  async findByUserAndFilters(userId, filters = {}) {
    const whereClause = { userId };

    if (filters.startDate && filters.endDate) {
      // Add one day to endDate to include the entire end day
      const endDate = new Date(filters.endDate);
      endDate.setDate(endDate.getDate() + 1);
      const endDateStr = endDate.toISOString().split('T')[0];

      whereClause.date = {
        [Op.gte]: filters.startDate,
        [Op.lt]: endDateStr
      };
    } else if (filters.startDate) {
      whereClause.date = {
        [Op.gte]: filters.startDate
      };
    } else if (filters.endDate) {
      // Add one day to endDate to include the entire end day
      const endDate = new Date(filters.endDate);
      endDate.setDate(endDate.getDate() + 1);
      const endDateStr = endDate.toISOString().split('T')[0];

      whereClause.date = {
        [Op.lt]: endDateStr
      };
    }

    if (filters.activityType) {
      whereClause.activityType = filters.activityType;
    }

    return await this.model.findAll({
      where: whereClause,
      order: [['date', 'DESC'], ['createdAt', 'DESC']]
    });
  }

  async getProgressSummary(userId, startDate, endDate) {
    const whereClause = { userId };

    if (startDate && endDate) {
      // Add one day to endDate to include the entire end day
      const endDateObj = new Date(endDate);
      endDateObj.setDate(endDateObj.getDate() + 1);
      const endDateStr = endDateObj.toISOString().split('T')[0];

      whereClause.date = {
        [Op.gte]: startDate,
        [Op.lt]: endDateStr
      };
    } else if (startDate) {
      whereClause.date = {
        [Op.gte]: startDate
      };
    } else if (endDate) {
      // Add one day to endDate to include the entire end day
      const endDateObj = new Date(endDate);
      endDateObj.setDate(endDateObj.getDate() + 1);
      const endDateStr = endDateObj.toISOString().split('T')[0];

      whereClause.date = {
        [Op.lt]: endDateStr
      };
    }

    return await this.model.findAll({
      where: whereClause,
      attributes: [
        'activityType',
        [models.sequelize.fn('SUM', models.sequelize.col('durationMinutes')), 'totalMinutes'],
        [models.sequelize.fn('COUNT', models.sequelize.col('id')), 'sessionCount']
      ],
      group: ['activityType'],
      raw: true
    });
  }

  async getWeeklyProgress(userId, weekStart, weekEnd) {
    // Add one day to weekEnd to include the entire end day
    const weekEndDate = new Date(weekEnd);
    weekEndDate.setDate(weekEndDate.getDate() + 1);
    const weekEndStr = weekEndDate.toISOString().split('T')[0];

    return await this.model.findAll({
      where: {
        userId,
        date: {
          [Op.gte]: weekStart,
          [Op.lt]: weekEndStr
        }
      },
      attributes: [
        'activityType',
        [models.sequelize.fn('SUM', models.sequelize.col('durationMinutes')), 'totalMinutes']
      ],
      group: ['activityType'],
      raw: true
    });
  }
}

module.exports = ProgressRepository;