const { PracticeRepository, PracticeTemplateRepository } = require('../repositories/PracticeRepository');

class PracticeService {
  constructor() {
    this.practiceRepository = new PracticeRepository();
    this.templateRepository = new PracticeTemplateRepository();
  }

  // Template methods
  async getTemplates(category) {
    const templates = await this.templateRepository.findByCategory(category);
    return { templates };
  }

  async getTemplate(templateId) {
    const template = await this.templateRepository.findById(templateId);

    if (!template) {
      throw new Error('Template not found');
    }

    return { template };
  }

  async getRandomPrompt(templateId) {
    const promptData = await this.templateRepository.getRandomPrompt(templateId);

    if (!promptData) {
      throw new Error('Template not found or no prompts available');
    }

    return promptData;
  }

  // Session methods
  async getSessions(userId, filters = {}) {
    const { sessionType, startDate, endDate } = filters;

    const sessions = await this.practiceRepository.findByUserAndFilters(userId, {
      sessionType,
      startDate,
      endDate
    });

    return { sessions };
  }

  async createSession(userId, sessionData) {
    const { sessionType, prompt, response, durationMinutes, confidenceLevel, notes } = sessionData;

    // Validate session data
    this.validateSessionData(sessionData);

    const session = await this.practiceRepository.create({
      userId,
      sessionType,
      prompt,
      response,
      durationMinutes,
      confidenceLevel,
      notes
    });

    return {
      message: 'Practice session created successfully',
      session
    };
  }

  async updateSession(sessionId, userId, updateData) {
    // Validate update data
    this.validateSessionData(updateData, false);

    const updated = await this.practiceRepository.update(sessionId, updateData, userId);

    if (!updated) {
      throw new Error('Practice session not found');
    }

    return { message: 'Practice session updated successfully' };
  }

  async deleteSession(sessionId, userId) {
    const deleted = await this.practiceRepository.delete(sessionId, userId);

    if (!deleted) {
      throw new Error('Practice session not found');
    }

    return { message: 'Practice session deleted successfully' };
  }

  async getWeeklySessionsCount(userId) {
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));

    return await this.practiceRepository.countSessionsThisWeek(userId, startOfWeek);
  }

  validateSessionData(data, isCreate = true) {
    if (isCreate) {
      if (!['interview', 'daily_standup', 'presentation', 'conversation'].includes(data.sessionType)) {
        throw new Error('Invalid session type');
      }
    }

    if (data.durationMinutes && data.durationMinutes < 1) {
      throw new Error('Duration must be at least 1 minute');
    }

    if (data.confidenceLevel && (data.confidenceLevel < 1 || data.confidenceLevel > 5)) {
      throw new Error('Confidence level must be between 1 and 5');
    }
  }
}

module.exports = PracticeService;