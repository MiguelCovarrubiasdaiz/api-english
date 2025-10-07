'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('user_stats', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      weekStartDate: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      totalHours: {
        type: Sequelize.DECIMAL(5, 2),
        defaultValue: 0
      },
      listeningHours: {
        type: Sequelize.DECIMAL(5, 2),
        defaultValue: 0
      },
      speakingHours: {
        type: Sequelize.DECIMAL(5, 2),
        defaultValue: 0
      },
      readingHours: {
        type: Sequelize.DECIMAL(5, 2),
        defaultValue: 0
      },
      writingHours: {
        type: Sequelize.DECIMAL(5, 2),
        defaultValue: 0
      },
      vocabularyLearned: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      diaryEntriesCount: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      practiceSessionsCount: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      }
    });

    await queryInterface.addIndex('user_stats', ['userId']);
    await queryInterface.addIndex('user_stats', ['weekStartDate']);
    await queryInterface.addIndex('user_stats', {
      unique: true,
      fields: ['userId', 'weekStartDate']
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('user_stats');
  }
};