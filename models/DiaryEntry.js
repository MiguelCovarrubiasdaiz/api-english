const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./User');

const DiaryEntry = sequelize.define('DiaryEntry', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  title: {
    type: DataTypes.STRING
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  entryDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  wordCount: {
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
  tableName: 'diary_entries',
  timestamps: true,
  hooks: {
    beforeSave: (entry) => {
      if (entry.content) {
        entry.wordCount = entry.content.split(/\s+/).filter(word => word.length > 0).length;
      }
    }
  }
});

DiaryEntry.belongsTo(User, { foreignKey: 'userId', as: 'user' });
User.hasMany(DiaryEntry, { foreignKey: 'userId', as: 'diaryEntries' });

module.exports = DiaryEntry;