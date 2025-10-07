'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('practice_sessions', {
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
      sessionType: {
        type: Sequelize.ENUM('interview', 'daily_standup', 'presentation', 'conversation'),
        allowNull: false
      },
      prompt: {
        type: Sequelize.TEXT
      },
      response: {
        type: Sequelize.TEXT
      },
      durationMinutes: {
        type: Sequelize.INTEGER
      },
      confidenceLevel: {
        type: Sequelize.INTEGER,
        validate: {
          min: 1,
          max: 5
        }
      },
      notes: {
        type: Sequelize.TEXT
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
    });

    await queryInterface.addIndex('practice_sessions', ['userId']);
    await queryInterface.addIndex('practice_sessions', ['sessionType']);
    await queryInterface.addIndex('practice_sessions', ['createdAt']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('practice_sessions');
  }
};