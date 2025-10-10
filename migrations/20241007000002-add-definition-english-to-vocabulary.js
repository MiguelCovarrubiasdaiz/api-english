'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('vocabulary', 'definitionEnglish', {
      type: Sequelize.TEXT,
      allowNull: true,
      after: 'definition'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('vocabulary', 'definitionEnglish');
  }
};