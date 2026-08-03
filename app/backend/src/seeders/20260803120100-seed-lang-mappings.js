'use strict'

const TRANSLATIONS = {
  color: 'kolor',
  length: 'długość',
  size: 'rozmiar',
  novelty: 'nowość',

  white: 'biały',
  black: 'czarny',
  grey: 'szary',
  silver: 'srebrny',
  gold: 'złoty',
  beige: 'beżowy',
  brown: 'brązowy',
  cream: 'kremowy',
  pink: 'różowy',
  violet: 'fioletowy',
  purple: 'purpurowy',
  red: 'czerwony',
  orange: 'pomarańczowy',
  yellow: 'żółty',
  green: 'zielony',
  blue: 'niebieski',

  mini: 'mini',
  midi: 'midi',
  maxi: 'maxi',

  xxs: 'XXS',
  xs: 'XS',
  s: 'S',
  m: 'M',
  l: 'L',
  xl: 'XL',
  xxl: 'XXL',
  xxxl: 'XXXL',
}

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const keys = Object.keys(TRANSLATIONS)
    const now = new Date()

    await queryInterface.bulkDelete('lang_mappings', {
      key_eng: { [Sequelize.Op.in]: keys },
    })

    await queryInterface.bulkInsert(
      'lang_mappings',
      keys.map((key) => ({
        key_eng: key,
        text_pl: TRANSLATIONS[key],
        created_at: now,
        updated_at: now,
      })),
    )
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('lang_mappings', {
      key_eng: { [Sequelize.Op.in]: Object.keys(TRANSLATIONS) },
    })
  },
}
