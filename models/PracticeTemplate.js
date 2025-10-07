const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const PracticeTemplate = sequelize.define('PracticeTemplate', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  category: {
    type: DataTypes.ENUM('interview', 'daily_standup', 'presentation', 'conversation'),
    allowNull: false
  },
  phrases: {
    type: DataTypes.JSON,
    allowNull: false
  },
  prompts: {
    type: DataTypes.JSON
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
  tableName: 'practice_templates',
  timestamps: true,
});

module.exports = PracticeTemplate;