const { models } = require('../models');
const { Op } = require('sequelize');

class StatsRepository {
  async getProgressHistory(userId, weeksAgo) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - (weeksAgo * 7));

    return await models.ProgressLog.findAll({
      where: {
        userId,
        date: {
          [Op.gte]: startDate.toISOString().split('T')[0]
        }
      },
      attributes: [
        [models.sequelize.fn('WEEK', models.sequelize.col('date')), 'week'],
        [models.sequelize.fn('YEAR', models.sequelize.col('date')), 'year'],
        'activityType',
        [models.sequelize.fn('SUM', models.sequelize.col('durationMinutes')), 'totalMinutes']
      ],
      group: ['week', 'year', 'activityType'],
      order: [['year', 'ASC'], ['week', 'ASC']],
      raw: true
    });
  }

  async getVocabularyGrowth(userId, monthsAgo) {
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - monthsAgo);

    return await models.Vocabulary.findAll({
      where: {
        userId,
        createdAt: {
          [Op.gte]: startDate
        }
      },
      attributes: [
        [models.sequelize.fn('YEAR', models.sequelize.col('createdAt')), 'year'],
        [models.sequelize.fn('MONTH', models.sequelize.col('createdAt')), 'month'],
        [models.sequelize.fn('COUNT', models.sequelize.col('id')), 'wordsLearned'],
        [models.sequelize.fn('SUM', models.sequelize.literal('CASE WHEN isMastered = 1 THEN 1 ELSE 0 END')), 'wordsMastered']
      ],
      group: ['year', 'month'],
      order: [['year', 'ASC'], ['month', 'ASC']],
      raw: true
    });
  }

  async getActivityDistribution(userId, startDate, endDate) {
    const whereClause = { userId };

    if (startDate && endDate) {
      whereClause.date = {
        [Op.between]: [startDate, endDate]
      };
    } else {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      whereClause.date = {
        [Op.gte]: thirtyDaysAgo.toISOString().split('T')[0]
      };
    }

    return await models.ProgressLog.findAll({
      where: whereClause,
      attributes: [
        'activityType',
        [models.sequelize.fn('SUM', models.sequelize.col('durationMinutes')), 'totalMinutes'],
        [models.sequelize.fn('COUNT', models.sequelize.col('id')), 'sessionCount'],
        [models.sequelize.fn('AVG', models.sequelize.col('durationMinutes')), 'avgDuration']
      ],
      group: ['activityType'],
      raw: true
    });
  }
}

module.exports = StatsRepository;