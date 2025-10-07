const DiaryRepository = require('../repositories/DiaryRepository');

class DiaryService {
  constructor() {
    this.diaryRepository = new DiaryRepository();
  }

  async getEntries(userId, filters = {}) {
    const { startDate, endDate, search } = filters;

    const entries = await this.diaryRepository.findByUserAndFilters(userId, {
      startDate,
      endDate,
      search
    });

    return { entries };
  }

  async getEntry(entryId, userId) {
    const entry = await this.diaryRepository.findUserEntry(entryId, userId);

    if (!entry) {
      throw new Error('Diary entry not found');
    }

    return { entry };
  }

  async createEntry(userId, entryData) {
    const { title, content, entryDate } = entryData;

    // Validate entry data
    this.validateEntryData(entryData);

    const entry = await this.diaryRepository.create({
      userId,
      title,
      content,
      entryDate
    });

    return {
      message: 'Diary entry created successfully',
      entry
    };
  }

  async updateEntry(entryId, userId, updateData) {
    // Validate update data
    this.validateEntryData(updateData, false);

    const updated = await this.diaryRepository.update(entryId, updateData, userId);

    if (!updated) {
      throw new Error('Diary entry not found');
    }

    return { message: 'Diary entry updated successfully' };
  }

  async deleteEntry(entryId, userId) {
    const deleted = await this.diaryRepository.delete(entryId, userId);

    if (!deleted) {
      throw new Error('Diary entry not found');
    }

    return { message: 'Diary entry deleted successfully' };
  }

  async getEntriesForExport(userId, filters = {}) {
    const { startDate, endDate } = filters;

    const entries = await this.diaryRepository.getEntriesForExport(userId, startDate, endDate);

    return {
      message: 'Export data ready',
      entries: entries.map(entry => ({
        title: entry.title || `Entry ${entry.entryDate}`,
        content: entry.content,
        date: entry.entryDate,
        wordCount: entry.wordCount
      }))
    };
  }

  async getWeeklyEntriesCount(userId) {
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    const weekStart = startOfWeek.toISOString().split('T')[0];

    return await this.diaryRepository.countEntriesThisWeek(userId, weekStart);
  }

  validateEntryData(data, isCreate = true) {
    if (isCreate) {
      if (!data.content?.trim()) {
        throw new Error('Content is required');
      }
      if (!data.entryDate) {
        throw new Error('Entry date is required');
      }
    }

    // Validate date format if provided
    if (data.entryDate && isNaN(Date.parse(data.entryDate))) {
      throw new Error('Invalid date format');
    }
  }
}

module.exports = DiaryService;