'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('progress_logs', {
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
        activityType: {
        type: Sequelize.ENUM('listening', 'speaking', 'reading', 'writing'),
        allowNull: false
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false
      },
        durationMinutes: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      date: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      notes: {
        type: Sequelize.TEXT
      },
        createdAt: {
            allowNull: false,
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
        }
    });

    await queryInterface.addIndex('progress_logs', ['userId']);
    await queryInterface.addIndex('progress_logs', ['activityType']);
    await queryInterface.addIndex('progress_logs', ['date']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('progress_logs');
  }
};