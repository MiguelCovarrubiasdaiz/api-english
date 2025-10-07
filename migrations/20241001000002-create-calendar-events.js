'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('calendar_events', {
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
      title: {
        type: Sequelize.STRING,
        allowNull: false
      },
      description: {
        type: Sequelize.TEXT
      },
        eventType: {
        type: Sequelize.ENUM('class', 'study', 'practice'),
        allowNull: false
      },
        startDatetime: {
        type: Sequelize.DATE,
        allowNull: false
      },
        endDatetime: {
        type: Sequelize.DATE,
        allowNull: false
      },
        isRecurring: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
        recurrencePattern: {
        type: Sequelize.STRING(50)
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

    await queryInterface.addIndex('calendar_events', ['userId']);
    await queryInterface.addIndex('calendar_events', ['startDatetime']);
    await queryInterface.addIndex('calendar_events', ['eventType']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('calendar_events');
  }
};