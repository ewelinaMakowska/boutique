'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /*     await queryInterface.addColumn('product_options', 'novelty', {
      type: Sequelize.STRING,
      allowNull: true
    }) */
  },

  async down(queryInterface, Sequelize) {
    //await queryInterface.removeColumn('product_options', 'novelty')
  },
}
