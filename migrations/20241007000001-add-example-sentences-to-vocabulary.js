'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('vocabulary', 'exampleSentenceEnglish', {
      type: Sequelize.TEXT,
      allowNull: true
    });

    await queryInterface.addColumn('vocabulary', 'exampleSentenceSpanish', {
      type: Sequelize.TEXT,
      allowNull: true
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('vocabulary', 'exampleSentenceEnglish');
    await queryInterface.removeColumn('vocabulary', 'exampleSentenceSpanish');
  }
};