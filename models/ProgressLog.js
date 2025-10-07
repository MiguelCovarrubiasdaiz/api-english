const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./User');

const ProgressLog = sequelize.define('ProgressLog', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  activityType: {
    type: DataTypes.ENUM('listening', 'speaking', 'reading', 'writing'),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  durationMinutes: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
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
  tableName: 'progress_logs',
  timestamps: true,
  updatedAt: false
});

ProgressLog.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(ProgressLog, { foreignKey: 'userId', as: 'progressLogs' });

module.exports = ProgressLog;