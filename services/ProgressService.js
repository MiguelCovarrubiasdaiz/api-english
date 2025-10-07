const ProgressRepository = require('../repositories/ProgressRepository');

class ProgressService {
  constructor() {
    this.progressRepository = new ProgressRepository();
  }

  async getProgressLogs(userId, filters = {}) {
    const { startDate, endDate, activityType } = filters;

    const logs = await this.progressRepository.findByUserAndFilters(userId, {
      startDate,
      endDate,
      activityType
    });

    return { logs };
  }

  async createProgressLog(userId, logData) {
    const { activityType, description, durationMinutes, date, notes } = logData;

    // Validate log data
    this.validateLogData(logData);

    const log = await this.progressRepository.create({
      userId,
      activityType,
      description,
      durationMinutes,
      date,
      notes
    });

    return {
      message: 'Progress logged successfully',
      log
    };
  }

  async updateProgressLog(logId, userId, updateData) {
    // Validate update data
    this.validateLogData(updateData, false);

    const updated = await this.progressRepository.update(logId, updateData, userId);

    if (!updated) {
      throw new Error('Progress log not found');
    }

    return { message: 'Progress log updated successfully' };
  }

  async deleteProgressLog(logId, userId) {
    const deleted = await this.progressRepository.delete(logId, userId);

    if (!deleted) {
      throw new Error('Progress log not found');
    }

    return { message: 'Progress log deleted successfully' };
  }

  async getProgressSummary(userId, filters = {}) {
    const { startDate, endDate } = filters;

    const summary = await this.progressRepository.getProgressSummary(userId, startDate, endDate);

    const totalMinutes = summary.reduce((acc, curr) => acc + parseInt(curr.totalMinutes), 0);

    return {
      summary,
      totalMinutes,
      totalHours: (totalMinutes / 60).toFixed(2)
    };
  }

  async getWeeklyProgress(userId) {
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(endOfWeek.getDate() + 6);

    const weekStart = startOfWeek.toISOString().split('T')[0];
    const weekEnd = endOfWeek.toISOString().split('T')[0];

    return await this.progressRepository.getWeeklyProgress(userId, weekStart, weekEnd);
  }

  validateLogData(data, isCreate = true) {
    if (isCreate) {
      if (!['listening', 'speaking', 'reading', 'writing'].includes(data.activityType)) {
        throw new Error('Invalid activity type');
      }
      if (!data.description?.trim()) {
        throw new Error('Description is required');
      }
      if (!data.durationMinutes || data.durationMinutes < 1) {
        throw new Error('Duration must be at least 1 minute');
      }
      if (!data.date) {
        throw new Error('Date is required');
      }
    }

    if (data.durationMinutes && data.durationMinutes < 1) {
      throw new Error('Duration must be at least 1 minute');
    }
  }
}

module.exports = ProgressService;