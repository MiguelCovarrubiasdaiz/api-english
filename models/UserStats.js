const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./User');

const UserStats = sequelize.define('UserStats', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  weekStartDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  totalHours: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0,

  },
  listeningHours: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0,

  },
  speakingHours: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0,

  },
  readingHours: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0,

  },
  writingHours: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0,

  },
  vocabularyLearned: {
    type: DataTypes.INTEGER,
    defaultValue: 0,

  },
  diaryEntriesCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,

  },
  practiceSessionsCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,

  },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
}, {
  tableName: 'user_stats',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['userId', 'weekStartDate']
    }
  ]
});

UserStats.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(UserStats, { foreignKey: 'userId', as: 'stats' });

module.exports = UserStats;