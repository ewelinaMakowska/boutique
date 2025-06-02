'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /*     await queryInterface.addColumn('filters', 'handler', {
      type: Sequelize.STRING,
      allowNull: true,
    }) */
    //await queryInterface.removeColumn('filters', 'novelty')
  },

  async down(queryInterface, Sequelize) {
    /*     await queryInterface.addColumn('filters', 'novelty', {
      type: Sequelize.STRING,
      allowNull: true,
    }) */
    //await queryInterface.removeColumn('filters', 'handler')
  },
}
