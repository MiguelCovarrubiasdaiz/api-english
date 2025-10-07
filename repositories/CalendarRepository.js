const BaseRepository = require('./BaseRepository');
const { models } = require('../models');
const { Op } = require('sequelize');

class CalendarRepository extends BaseRepository {
  constructor() {
    super(models.CalendarEvent);
  }

  async findByUserAndDateRange(userId, startDate, endDate) {
    const whereClause = { userId };

    if (startDate && endDate) {
      whereClause.startDatetime = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    return await this.model.findAll({
      where: whereClause,
      order: [['startDatetime', 'ASC']]
    });
  }

  async findUserEvents(userId, options = {}) {
    return await this.model.findAll({
      where: { userId },
      ...options
    });
  }

  async createEvent(eventData) {
    return await this.model.create({
      ...eventData,
      startDatetime: new Date(eventData.startDatetime),
      endDatetime: new Date(eventData.endDatetime)
    });
  }

  async updateEvent(id, userId, eventData) {
    const updateData = { ...eventData };

    if (updateData.startDatetime) {
      updateData.startDatetime = new Date(updateData.startDatetime);
    }
    if (updateData.endDatetime) {
      updateData.endDatetime = new Date(updateData.endDatetime);
    }

    return await this.update(id, updateData, userId);
  }
}

module.exports = CalendarRepository;