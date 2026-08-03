'use strict'

const COLUMN_DEFINITION = 'DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP'

const rename = (queryInterface, from, to) =>
  queryInterface.sequelize.query(
    `ALTER TABLE \`lang_mappings\` CHANGE COLUMN \`${from}\` \`${to}\` ${COLUMN_DEFINITION}`,
  )

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const table = await queryInterface.describeTable('lang_mappings')

    if (table.createdAt && !table.created_at) {
      await rename(queryInterface, 'createdAt', 'created_at')
    }

    if (table.updatedAt && !table.updated_at) {
      await rename(queryInterface, 'updatedAt', 'updated_at')
    }
  },

  async down(queryInterface) {
    const table = await queryInterface.describeTable('lang_mappings')

    if (table.created_at && !table.createdAt) {
      await rename(queryInterface, 'created_at', 'createdAt')
    }

    if (table.updated_at && !table.updatedAt) {
      await rename(queryInterface, 'updated_at', 'updatedAt')
    }
  },
}
