'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true
        }
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
        weeklyGoalMinutes: {
        type: Sequelize.INTEGER,
        defaultValue: 300
      },
        proficiencyLevel: {
        type: Sequelize.ENUM('beginner', 'elementary', 'intermediate', 'upper_intermediate', 'advanced', 'proficient'),
        defaultValue: 'intermediate'
      },
        techStack: {
        type: Sequelize.ENUM('frontend', 'backend', 'fullstack', 'mobile', 'devops', 'data', 'qa', 'other'),
        defaultValue: 'fullstack'
      },
        learningFocus: {
        type: Sequelize.ENUM('speaking', 'technical', 'interviews', 'presentations', 'writing', 'general'),
        defaultValue: 'speaking'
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

    await queryInterface.addIndex('users', ['email']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('users');
  }
};