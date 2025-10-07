'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('vocabulary', {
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
      word: {
        type: Sequelize.STRING,
        allowNull: false
      },
      definition: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      context: {
        type: Sequelize.TEXT
      },
      difficultyLevel: {
        type: Sequelize.INTEGER,
        defaultValue: 1,
        validate: {
          min: 1,
          max: 5
        }
      },
      timesReviewed: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      nextReviewDate: {
        type: Sequelize.DATEONLY
      },
      isMastered: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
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

    await queryInterface.addIndex('vocabulary', ['userId']);
    await queryInterface.addIndex('vocabulary', ['word']);
    await queryInterface.addIndex('vocabulary', ['isMastered']);
    await queryInterface.addIndex('vocabulary', ['nextReviewDate']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('vocabulary');
  }
};