import { Op, WhereOptions, type Order } from 'sequelize'
import { mapValues, mapKeys, snakeCase, isPlainObject } from 'lodash'

export const getSortOrder = (sort: string | undefined): Order => {
  const orderMappings: Record<string, Order> = {
    default: [
      ['novelty', 'DESC'],
      ['emptyStocks', 'ASC'],

      ['createdAt', 'DESC'],
      ['id', 'ASC'],
    ],
    price_asc: [
      ['price', 'ASC'],
      ['id', 'ASC'],
    ],
    price_desc: [
      ['price', 'DESC'],
      ['id', 'ASC'],
    ],
    old_first: [
      ['createdAt', 'ASC'],
      ['id', 'ASC'],
    ],
  }

  if (!sort || !orderMappings[sort]) return orderMappings.default
  return orderMappings[sort]
}

export const getMultipleFilterCondition = (
  filterName: string,
  options: string[] | string | undefined,
): WhereOptions | null => {
  const values = Array.isArray(options) ? options : (options ?? '').split(',')

  const nonEmptyValues = values.filter(Boolean)
  if (nonEmptyValues.length === 0) return null

  return {
    [Op.or]: nonEmptyValues.map((value) => ({
      [filterName]: { [Op.like]: `%"${value}"%` },
    })),
  }
}

export const getScalarFilterCondition = (
  filterName: string,
  options: string[] | string | undefined,
): WhereOptions | null => {
  const values = Array.isArray(options) ? options : (options ?? '').split(',')

  const nonEmptyValues = values.filter(Boolean)
  if (nonEmptyValues.length === 0) return null

  return { [filterName]: { [Op.in]: nonEmptyValues } }
}

export const deepSnakeCase = (input: unknown): unknown => {
  if (Array.isArray(input)) {
    return input.map(deepSnakeCase)
  }

  if (isPlainObject(input)) {
    const snakeCased = mapKeys(input as object, (_, key) => snakeCase(key))
    return mapValues(snakeCased, deepSnakeCase)
  }

  if (typeof input === 'string') {
    if (input.includes(',')) {
      return input
        .split(',')
        .map((value) => snakeCase(value.trim()))
        .join(',')
    }
    return snakeCase(input)
  }

  return input
}

export const extractSendableAttributesFromObject = (
  object: Record<string, any>,
  sendableAttributes: Array<string>,
): Record<string, unknown> => {
  const sendableObj = {}
  for (const attr of sendableAttributes)
    sendableObj[attr] = object.dataValues[attr]
  return sendableObj
}

export const makeRowsSendableWithSelectedAttributes = (
  rows: Array<any>,
  sendableAttributes: Array<string>,
): Array<Record<string, unknown>> =>
  rows.map((row) =>
    extractSendableAttributesFromObject(row, sendableAttributes),
  )

export const parseArray = (
  paramInput: string | Array<string>,
): Array<string> => {
  if (Array.isArray(paramInput)) return paramInput
  return paramInput.split(',')
}

export const parseJson = (input: string): unknown => {
  try {
    return JSON.parse(input)
  } catch (error) {}
  return input
}

export const removeDuplicatesFromObjectsArrayByAttribute = (
  objArray: Array<any>,
  idAttr: string = 'id',
): Array<any> => {
  const seen = new Set()
  return objArray.filter((obj) => {
    const val = obj?.[idAttr]
    if (seen.has(val)) {
      return false
    }
    seen.add(val)
    return true
  })
}
