'use strict'

const { randomUUID } = require('crypto')

const CATEGORY_DRESSES = '1'
const CATEGORY_ACCESSORIES = '2'
const CATEGORY_SHOES = '3'

const COLOR_VALUES = [
  'white', 'black', 'grey', 'silver', 'gold', 'beige', 'brown', 'cream',
  'pink', 'violet', 'purple', 'red', 'orange', 'yellow', 'green', 'blue',
]
const LENGTH_VALUES = ['mini', 'midi', 'maxi']
const SIZE_VALUES = ['xs', 's', 'm', 'l', 'xl']
const MATERIAL_VALUES = ['cotton', 'linen', 'silk', 'satin', 'chiffon', 'velvet', 'lace']

// Pattern with all products out of stock, to exercise the "Produkt wyprzedany" badge.
const SOLD_OUT_PATTERN_NAME = 'Marilyn'

const dressPatterns = [
  { name: 'Audrey', length: 'mini', material: 'satin', colors: ['black', 'red'], sizes: ['xs', 's', 'm', 'l'], price: 219.99, novelty: false, description: 'Klasyczna czarna mini z satyny, wcięta w talii - ponadczasowy krój rodem z lat 60.', image: 'https://i.imgur.com/zVvMA15.jpeg' },
  { name: 'Filomena', length: 'midi', material: 'silk', colors: ['cream', 'gold'], sizes: ['s', 'm', 'l', 'xl'], price: 349.0, novelty: false, description: 'Jedwabna sukienka midi o miękkim splocie, idealna na wieczorne wyjście.', image: 'https://i.imgur.com/Yi44ZSl.jpeg' },
  { name: 'Marilyn', length: 'mini', material: 'satin', colors: ['red', 'white'], sizes: ['xs', 's', 'm'], price: 259.5, novelty: false, description: 'Zmysłowa satynowa mini w stylu retro Hollywood.', image: 'https://i.imgur.com/y8by2QD.jpeg' },
  { name: 'Beatrice', length: 'maxi', material: 'chiffon', colors: ['green', 'blue'], sizes: ['s', 'm', 'l', 'xl'], price: 279.99, novelty: false, description: 'Zwiewna szyfonowa maxi, lekka jak piórko na letnie wieczory.', image: 'https://i.imgur.com/kPaClaT.jpeg' },
  { name: 'Camille', length: 'midi', material: 'linen', colors: ['beige', 'white'], sizes: ['xs', 's', 'm', 'l'], price: 189.0, novelty: false, description: 'Lniana sukienka midi w naturalnych barwach, oddychająca i wygodna.' },
  { name: 'Odette', length: 'maxi', material: 'silk', colors: ['black', 'violet'], sizes: ['s', 'm', 'l'], price: 329.0, novelty: true, description: 'Elegancka jedwabna maxi z głębokim dekoltem na plecach.' },
  { name: 'Ingrid', length: 'mini', material: 'cotton', colors: ['white', 'pink'], sizes: ['xs', 's', 'm', 'l', 'xl'], price: 149.99, novelty: false, description: 'Bawełniana sukienka mini na co dzień, w kwiecistym duchu skandynawskiego lata.' },
  { name: 'Seraphina', length: 'maxi', material: 'velvet', colors: ['purple', 'black'], sizes: ['m', 'l', 'xl'], price: 359.0, novelty: true, description: 'Aksamitna maxi o głębokich barwach, stworzona na zimowe przyjęcia.' },
  { name: 'Josephine', length: 'midi', material: 'satin', colors: ['gold', 'cream'], sizes: ['s', 'm', 'l'], price: 299.0, novelty: false, description: 'Satynowa sukienka midi z delikatnym połyskiem, na specjalne okazje.' },
  { name: 'Rosalind', length: 'mini', material: 'cotton', colors: ['yellow', 'white'], sizes: ['xs', 's', 'm'], price: 159.0, novelty: false, description: 'Słoneczna bawełniana mini, lekka i pełna energii.' },
  { name: 'Eleonora', length: 'maxi', material: 'lace', colors: ['white', 'grey'], sizes: ['s', 'm', 'l', 'xl'], price: 389.0, novelty: true, description: 'Koronkowa maxi o romantycznym, vintage charakterze.' },
  { name: 'Matylda', length: 'midi', material: 'cotton', colors: ['pink', 'blue'], sizes: ['xs', 's', 'm', 'l'], price: 179.0, novelty: false, description: 'Uniwersalna bawełniana midi na każdą porę roku.' },
]

const shoePatterns = [
  { name: 'Vivienne Heels', colors: ['black', 'beige'], sizes: ['36', '37', '38', '39', '40', '41'], price: 259.0, novelty: false, description: 'Klasyczne szpilki na smukłym obcasie.' },
  { name: 'Colette Ankle Boots', colors: ['black', 'brown'], sizes: ['37', '38', '39', '40', '41'], price: 329.0, novelty: true, description: 'Skórzane botki na zimne dni, na lekkiej platformie.' },
  { name: 'Margaux Sandals', colors: ['gold', 'white'], sizes: ['36', '37', '38', '39', '40'], price: 199.0, novelty: false, description: 'Letnie sandały na słupku z delikatnymi paskami.' },
  { name: 'Harlow Loafers', colors: ['brown', 'black'], sizes: ['37', '38', '39', '40', '41'], price: 229.0, novelty: false, description: 'Wygodne mokasyny na co dzień do biura i na miasto.' },
  { name: 'Odile Ballet Flats', colors: ['pink', 'black'], sizes: ['36', '37', '38', '39', '40'], price: 179.0, novelty: false, description: 'Baleriny o miękkiej podeszwie, idealne na cały dzień.' },
  { name: 'Adeline Knee Boots', colors: ['black', 'grey'], sizes: ['37', '38', '39', '40', '41'], price: 399.0, novelty: true, description: 'Kozaki za kolano na jesienno-zimowy sezon.' },
]

const accessoryPatterns = [
  { name: 'Iris Silk Scarf', colors: ['red', 'blue'], sizes: ['uniwersalny'], price: 89.0, novelty: false, description: 'Jedwabna chusta dodająca charakteru każdej stylizacji.' },
  { name: 'Noor Leather Belt', colors: ['black', 'brown'], sizes: ['uniwersalny'], price: 99.0, novelty: false, description: 'Skórzany pasek z klasyczną klamrą.' },
  { name: 'Wanda Clutch Bag', colors: ['gold', 'black'], sizes: ['uniwersalny'], price: 149.0, novelty: true, description: 'Kopertówka na wieczorne wyjścia.' },
  { name: 'Zosia Beret', colors: ['beige', 'grey'], sizes: ['uniwersalny'], price: 69.0, novelty: false, description: 'Wełniany beret w stylu paryskim.' },
  { name: 'Palma Sunglasses', colors: ['black', 'brown'], sizes: ['uniwersalny'], price: 129.0, novelty: false, description: 'Okulary przeciwsłoneczne o klasycznym kroju.' },
  { name: 'Klara Statement Earrings', colors: ['gold', 'silver'], sizes: ['uniwersalny'], price: 79.0, novelty: true, description: 'Wyraziste kolczyki dopełniające stylizację.' },
]

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

function buildPatternsAndProducts(patterns, categoryId, startPatternId, startProductId) {
  let patternId = startPatternId
  let productId = startProductId

  const patternRows = []
  const productRows = []

  for (const pattern of patterns) {
    const currentPatternId = patternId++
    const forceSoldOut = pattern.name === SOLD_OUT_PATTERN_NAME
    const variants = []

    for (const size of pattern.sizes) {
      for (const color of pattern.colors) {
        variants.push({
          id: productId++,
          product_pattern_id: String(currentPatternId),
          price: null,
          image: null,
          color,
          stock: forceSoldOut ? 0 : randomInt(0, 30),
          size,
          created_at: new Date(),
          updated_at: new Date(),
        })
      }
    }

    const hasStock = variants.some((variant) => variant.stock > 0)

    patternRows.push({
      id: currentPatternId,
      name: pattern.name,
      price: pattern.price,
      image: pattern.image || null,
      description: pattern.description,
      category_id: categoryId,
      length: pattern.length || null,
      material: pattern.material || null,
      sizes: JSON.stringify(pattern.sizes),
      colors: JSON.stringify(pattern.colors),
      default_size: pattern.sizes[0],
      default_color: pattern.colors[0],
      empty_stocks: !hasStock,
      novelty: pattern.novelty,
      created_at: new Date(),
      updated_at: new Date(),
    })

    productRows.push(...variants)
  }

  return { patternRows, productRows, nextPatternId: patternId, nextProductId: productId }
}

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('categories', [
      { id: CATEGORY_DRESSES, name: 'Sukienki', parent_id: null },
      { id: CATEGORY_ACCESSORIES, name: 'Akcesoria', parent_id: null },
      { id: CATEGORY_SHOES, name: 'Buty', parent_id: null },
    ])

    const filterIds = {
      color: randomUUID(),
      length: randomUUID(),
      size: randomUUID(),
      material: randomUUID(),
      novelty: randomUUID(),
    }

    const now = new Date()

    await queryInterface.bulkInsert('filters', [
      { id: filterIds.color, name: 'color', possible_values: JSON.stringify(COLOR_VALUES), handler: 'checkboxes', created_at: now, updated_at: now },
      { id: filterIds.length, name: 'length', possible_values: JSON.stringify(LENGTH_VALUES), handler: 'checkboxes', created_at: now, updated_at: now },
      { id: filterIds.size, name: 'size', possible_values: JSON.stringify(SIZE_VALUES), handler: 'checkboxes', created_at: now, updated_at: now },
      { id: filterIds.material, name: 'material', possible_values: JSON.stringify(MATERIAL_VALUES), handler: 'checkboxes', created_at: now, updated_at: now },
      { id: filterIds.novelty, name: 'novelty', possible_values: 'boolean', handler: 'switch', created_at: now, updated_at: now },
    ])

    // ProductOptions.material column doesn't exist, so `material` is intentionally
    // never referenced in available_filters - the frontend Filters class would
    // crash on JSON.parse(undefined) if it were.
    await queryInterface.bulkInsert('product_options', [
      {
        id: randomUUID(),
        category_id: CATEGORY_DRESSES,
        size: JSON.stringify(SIZE_VALUES),
        length: JSON.stringify(LENGTH_VALUES),
        color: JSON.stringify(COLOR_VALUES),
        available_filters: JSON.stringify([filterIds.color, filterIds.length, filterIds.size, filterIds.novelty]),
        novelty: 'boolean',
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        category_id: CATEGORY_ACCESSORIES,
        size: JSON.stringify(['uniwersalny']),
        length: null,
        color: JSON.stringify(COLOR_VALUES),
        available_filters: JSON.stringify([filterIds.color, filterIds.novelty]),
        novelty: 'boolean',
        created_at: now,
        updated_at: now,
      },
      {
        id: randomUUID(),
        category_id: CATEGORY_SHOES,
        size: JSON.stringify(['36', '37', '38', '39', '40', '41']),
        length: null,
        color: JSON.stringify(COLOR_VALUES),
        available_filters: JSON.stringify([filterIds.color, filterIds.size, filterIds.novelty]),
        novelty: 'boolean',
        created_at: now,
        updated_at: now,
      },
    ])

    let nextPatternId = 1
    let nextProductId = 1
    const allPatternRows = []
    const allProductRows = []

    for (const [patterns, categoryId] of [
      [dressPatterns, CATEGORY_DRESSES],
      [shoePatterns, CATEGORY_SHOES],
      [accessoryPatterns, CATEGORY_ACCESSORIES],
    ]) {
      const { patternRows, productRows, nextPatternId: updatedPatternId, nextProductId: updatedProductId } =
        buildPatternsAndProducts(patterns, categoryId, nextPatternId, nextProductId)

      allPatternRows.push(...patternRows)
      allProductRows.push(...productRows)
      nextPatternId = updatedPatternId
      nextProductId = updatedProductId
    }

    await queryInterface.bulkInsert('product_patterns', allPatternRows)
    await queryInterface.bulkInsert('products', allProductRows)
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('products', null, {})
    await queryInterface.bulkDelete('product_patterns', null, {})
    await queryInterface.bulkDelete('product_options', null, {})
    await queryInterface.bulkDelete('filters', null, {})
    await queryInterface.bulkDelete('categories', null, {})
  },
}
