const { sequelize } = require('../config/database');

const User = require('./User');
const CalendarEvent = require('./CalendarEvent');
const ProgressLog = require('./ProgressLog');
const Vocabulary = require('./Vocabulary');
const DiaryEntry = require('./DiaryEntry');
const PracticeSession = require('./PracticeSession');
const PracticeTemplate = require('./PracticeTemplate');
const UserStats = require('./UserStats');

const models = {
  User,
  CalendarEvent,
  ProgressLog,
  Vocabulary,
  DiaryEntry,
  PracticeSession,
  PracticeTemplate,
  UserStats,
  sequelize
};

const initializeDatabase = async () => {
  try {
    await sequelize.sync({ force: false });
    console.log('Database synchronized successfully');

    const templatesCount = await PracticeTemplate.count();
    if (templatesCount === 0) {
      await seedPracticeTemplates();
    }
  } catch (error) {
    console.error('Error synchronizing database:', error);
    throw error;
  }
};

const seedPracticeTemplates = async () => {
  const templates = [
    {
      title: 'Daily Standup',
      category: 'daily_standup',
      phrases: [
        'Yesterday I worked on...',
        'Today I will focus on...',
        'I am blocked by...',
        'I need help with...',
        'The task is in progress',
        'I completed the feature',
        'I am waiting for code review'
      ],
      prompts: [
        'Explain what you worked on yesterday',
        'What are your plans for today?',
        'Do you have any blockers?',
        'Describe a technical challenge you faced'
      ]
    },
    {
      title: 'Technical Interview',
      category: 'interview',
      phrases: [
        'Let me think about this problem',
        'The time complexity is...',
        'The space complexity is...',
        'I would approach this by...',
        'One edge case to consider is...',
        'Let me trace through an example'
      ],
      prompts: [
        'Explain how you would reverse a linked list',
        'How would you optimize this algorithm?',
        'Tell me about a challenging project you worked on',
        'Explain the difference between REST and GraphQL'
      ]
    },
    {
      title: 'Code Review Discussion',
      category: 'conversation',
      phrases: [
        'I have some feedback on this code',
        'This looks good to me',
        'Could you explain this logic?',
        'I suggest we refactor this part',
        'This might cause performance issues',
        'Good catch on that bug'
      ],
      prompts: [
        'Review this code snippet and provide feedback',
        'Explain why this code might be problematic',
        'Suggest improvements for this function',
        'Discuss the trade-offs of this approach'
      ]
    }
  ];

  await PracticeTemplate.bulkCreate(templates);
  console.log('Practice templates seeded successfully');
};

module.exports = { models, initializeDatabase };