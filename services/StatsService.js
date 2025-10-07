const StatsRepository = require('../repositories/StatsRepository');
const ProgressService = require('./ProgressService');
const VocabularyService = require('./VocabularyService');
const DiaryService = require('./DiaryService');
const PracticeService = require('./PracticeService');
const UserRepository = require('../repositories/UserRepository');

class StatsService {
  constructor() {
    this.statsRepository = new StatsRepository();
    this.progressService = new ProgressService();
    this.vocabularyService = new VocabularyService();
    this.diaryService = new DiaryService();
    this.practiceService = new PracticeService();
    this.userRepository = new UserRepository();
  }

  async getDashboardStats(userId) {
    try {
      // Get weekly progress
      const weeklyProgress = await this.progressService.getWeeklyProgress(userId);
      const totalWeeklyMinutes = weeklyProgress.reduce((acc, curr) => acc + parseInt(curr.totalMinutes || 0), 0);

      // Get user's weekly goal
      const user = await this.userRepository.findByIdWithProfile(userId);
      const weeklyGoalMinutes = (user?.weeklyGoalHours || 10) * 60;

      // Get vocabulary stats
      const vocabularyStats = await this.vocabularyService.getVocabularyStats(userId);

      // Get this week's diary entries and practice sessions
      const diaryEntriesCount = await this.diaryService.getWeeklyEntriesCount(userId);
      const practiceSessionsCount = await this.practiceService.getWeeklySessionsCount(userId);

      return {
        weeklyProgress: {
          current: totalWeeklyMinutes,
          goal: weeklyGoalMinutes,
          percentage: Math.min((totalWeeklyMinutes / weeklyGoalMinutes) * 100, 100).toFixed(1),
          breakdown: weeklyProgress
        },
        vocabulary: vocabularyStats,
        thisWeek: {
          diaryEntries: diaryEntriesCount,
          practiceSessions: practiceSessionsCount
        }
      };
    } catch (error) {
      throw new Error(`Failed to get dashboard stats: ${error.message}`);
    }
  }

  async getProgressHistory(userId, weeks = 8) {
    try {
      const progressHistory = await this.statsRepository.getProgressHistory(userId, weeks);
      return { progressHistory };
    } catch (error) {
      throw new Error(`Failed to get progress history: ${error.message}`);
    }
  }

  async getVocabularyGrowth(userId, months = 6) {
    try {
      const vocabularyGrowth = await this.statsRepository.getVocabularyGrowth(userId, months);
      return { vocabularyGrowth };
    } catch (error) {
      throw new Error(`Failed to get vocabulary growth: ${error.message}`);
    }
  }

  async getActivityDistribution(userId, filters = {}) {
    try {
      const { startDate, endDate } = filters;

      const distribution = await this.statsRepository.getActivityDistribution(userId, startDate, endDate);

      const totalMinutes = distribution.reduce((acc, curr) => acc + parseInt(curr.totalMinutes || 0), 0);

      const distributionWithPercentage = distribution.map(item => ({
        ...item,
        percentage: totalMinutes > 0 ? ((item.totalMinutes / totalMinutes) * 100).toFixed(1) : 0,
        avgDuration: parseFloat(item.avgDuration).toFixed(1)
      }));

      return {
        distribution: distributionWithPercentage,
        totalMinutes
      };
    } catch (error) {
      throw new Error(`Failed to get activity distribution: ${error.message}`);
    }
  }
}

module.exports = StatsService;