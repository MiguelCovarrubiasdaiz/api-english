const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  weeklyGoalMinutes: {
    type: DataTypes.INTEGER,
    defaultValue: 300,
  },
  proficiencyLevel: {
    type: DataTypes.ENUM('beginner', 'elementary', 'intermediate', 'upper_intermediate', 'advanced', 'proficient'),
    defaultValue: 'intermediate',
  },
  techStack: {
    type: DataTypes.ENUM('frontend', 'backend', 'fullstack', 'mobile', 'devops', 'data', 'qa', 'other'),
    defaultValue: 'fullstack',

  },
  learningFocus: {
    type: DataTypes.ENUM('speaking', 'technical', 'interviews', 'presentations', 'writing', 'general'),
    defaultValue: 'speaking',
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
  tableName: 'users',
  timestamps: true,
});

module.exports = User;