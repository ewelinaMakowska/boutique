'use strict'

const { randomUUID } = require('crypto')

const ALL_CATEGORY_ID = '999'
const ALL_CATEGORY_NAME = 'Wszystkie'

const FILTER_NAMES = ['color', 'length', 'size', 'novelty']

const ALL_COLORS = [
  'white',
  'black',
  'grey',
  'silver',
  'gold',
  'beige',
  'brown',
  'cream',
  'pink',
  'violet',
  'purple',
  'red',
  'orange',
  'yellow',
  'green',
  'blue',
]
const ALL_LENGTHS = ['mini', 'midi', 'maxi']
const ALL_SIZES = [
  'xs',
  's',
  'm',
  'l',
  'xl',
  '36',
  '37',
  '38',
  '39',
  '40',
  '41',
  'uniwersalny',
]

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date()

    const [existingCategory] = await queryInterface.sequelize.query(
      'SELECT id FROM categories WHERE id = :id',
      {
        replacements: { id: ALL_CATEGORY_ID },
        type: Sequelize.QueryTypes.SELECT,
      },
    )

    if (!existingCategory) {
      await queryInterface.bulkInsert('categories', [
        { id: ALL_CATEGORY_ID, name: ALL_CATEGORY_NAME, parent_id: null },
      ])
    }

    const filterRows = await queryInterface.sequelize.query(
      'SELECT id, name FROM filters WHERE name IN (:names)',
      {
        replacements: { names: FILTER_NAMES },
        type: Sequelize.QueryTypes.SELECT,
      },
    )

    const filterIds = FILTER_NAMES.map((name) => {
      const row = filterRows.find((filter) => filter.name === name)
      if (!row) throw new Error(`Missing filter row for "${name}"`)
      return row.id
    })

    await queryInterface.bulkDelete('product_options', {
      category_id: ALL_CATEGORY_ID,
    })

    await queryInterface.bulkInsert('product_options', [
      {
        id: randomUUID(),
        category_id: ALL_CATEGORY_ID,
        size: JSON.stringify(ALL_SIZES),
        length: JSON.stringify(ALL_LENGTHS),
        color: JSON.stringify(ALL_COLORS),
        available_filters: JSON.stringify(filterIds),
        novelty: 'boolean',
        created_at: now,
        updated_at: now,
      },
    ])
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('product_options', {
      category_id: ALL_CATEGORY_ID,
    })
    await queryInterface.bulkDelete('categories', { id: ALL_CATEGORY_ID })
  },
}
