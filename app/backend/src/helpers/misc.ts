import type { Order } from 'sequelize'
import { Op, WhereOptions } from 'sequelize' 
import _ from 'lodash'

export const getSortOrder = (sort: string | undefined): Order => {
  const orderMappings: Record<string, Order> = {
    default: [['createdAt', 'DESC'], ['id', 'ASC']],
    price_asc: [['price', 'ASC'], ['id', 'ASC']],
    price_desc: [['price', 'DESC'], ['id', 'ASC']],
    old_first: [['createdAt', 'ASC'], ['id', 'ASC']],
  }

  if (!sort || !orderMappings[sort]) return orderMappings.default
  return orderMappings[sort]
}


export const getMultipleFilterCondition = (
  filterName: string,
  options: string[] | string | undefined
): WhereOptions | null => {
  console.log('getMultipleFilterCondition', filterName, options)

  const values = Array.isArray(options)
    ? options
    : (options ?? '').split(',')

  const nonEmptyValues = values.filter(Boolean)
  if (nonEmptyValues.length === 0) return null

  return {
    [Op.or]: nonEmptyValues.map(value => ({
      [filterName]: { [Op.like]: `%"${value}"%` }
    }))
  }
}

export const deepSnakeCase = (input: any): any => {
  if (_.isArray(input)) {
    return input.map(deepSnakeCase)
  }

  if (_.isPlainObject(input)) {
    const snakeCased = _.mapKeys(input, (_, key) => _.snakeCase(key))
    return _.mapValues(snakeCased, deepSnakeCase) // 🔁 konwertujemy też wartości
  }

  if (typeof input === 'string') {
    return _.snakeCase(input)
  }

  return input
}
