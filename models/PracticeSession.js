const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./User');

const PracticeSession = sequelize.define('PracticeSession', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  sessionType: {
    type: DataTypes.ENUM('interview', 'daily_standup', 'presentation', 'conversation'),
    allowNull: false,
  },
  prompt: {
    type: DataTypes.TEXT
  },
  response: {
    type: DataTypes.TEXT
  },
  durationMinutes: {
    type: DataTypes.INTEGER,
  },
  confidenceLevel: {
    type: DataTypes.INTEGER,
    validate: {
      min: 1,
      max: 5
    },
  },
  notes: {
    type: DataTypes.TEXT
  },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
}, {
  tableName: 'practice_sessions',
  timestamps: true,
    updatedAt:false,
});

PracticeSession.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(PracticeSession, { foreignKey: 'userId', as: 'practiceSessions' });

module.exports = PracticeSession;