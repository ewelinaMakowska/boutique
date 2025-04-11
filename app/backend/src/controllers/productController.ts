import { Request, Response } from "express"
const { Product, ProductPattern } = require("../models/associations")
const ProductOptions = require("../models/ProductOptions") 
const Filters = require("../models/Filters")

export const getAllProductsPatterns = async (req: Request, res: Response) => {
  console.log('products index route')
  try {
    const products = await ProductPattern.findAll()
    res.json(products)
  } catch (error) {
    console.error("❌ Błąd pobierania produktów:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}

interface ProductPatternsQuery {
  category_id?: string
  sort?: string,
  pagination: {
    page: string,
    limit: string
  },
  filters: {

  }
}

export const getProductPatterns = async (
  req: Request<{}, {}, {}, ProductPatternsQuery>,
  res: Response
) => {
  console.log('📍 Endpoint: /products (product patterns)', req.query)
  //permitted params: page, limit, category_id

  let { pagination, category_id, sort } = req.query
  let { page, limit } = pagination

  const pageNumber = parseInt(page || '1')
  const pageSize = parseInt(limit || '10')
  const categoryId = parseInt(category_id || '1')

  const offset = (pageNumber - 1) * pageSize

  if (!sort) sort = 'default'

  const orderMappings = {
    default: [['createdAt', 'DESC'], ['id', 'ASC']] as const,
    price_asc: [['price', 'ASC'], ['id', 'ASC']] as const,
    price_desc: [['price', 'DESC'], ['id', 'ASC']] as const,
    old_first: [['createdAt', 'ASC'], ['id', 'ASC']] as const,
  }

  type SortKey = keyof typeof orderMappings
  const isValidSortKey = (key: string): key is SortKey => key in orderMappings
  const validSort: SortKey = isValidSortKey(sort) ? sort : 'default'

  const order = orderMappings[validSort]

  try {
    const { count, rows } = await ProductPattern.findAndCountAll({
      where: { categoryId },
      limit: pageSize,
      offset,
      order,
    })

    const totalPages = Math.ceil(count / pageSize)

    return res.status(200).json({
      data: rows,
      pagination: {
        totalItems: count,
        totalPages,
        currentPage: pageNumber,
        pageSize,
      },
    })
  } catch (error: any) {
    console.error("❌ Błąd pobierania produktów:", error.message)
    return res.status(500).json({ error: 'Wystąpił błąd podczas pobierania produktów.' })
  }
}

interface DressesQuery {
  sort?: string,
  filters?: {
    length: [],
    novelty: boolean,
    color: []
  },
  pagination?: {
    page: string,
    limit: string
  },
}
export const getDresses = async (
  req: Request<{}, {}, {}, DressesQuery>,
  res: Response
) => {
  console.log('📍 Endpoint: /products (product patterns - dresses)', req.query)
  //permitted params: page, limit, category_id
  //+ filters: length, novelty, color
  //category id wiadomo jakie

  let { sort, filters, pagination } = req.query
  let { length, novelty, color } = filters
  let { limit, page } = pagination

  const pageNumber = parseInt(page || '1')
  const pageSize = parseInt(limit || '10')

  const offset = (pageNumber - 1) * pageSize

  if (!sort) sort = 'default'

  const orderMappings = {
    default: [['createdAt', 'DESC'], ['id', 'ASC']] as const,
    price_asc: [['price', 'ASC'], ['id', 'ASC']] as const,
    price_desc: [['price', 'DESC'], ['id', 'ASC']] as const,
    old_first: [['createdAt', 'ASC'], ['id', 'ASC']] as const,
  }

  type SortKey = keyof typeof orderMappings
  const isValidSortKey = (key: string): key is SortKey => key in orderMappings
  const validSort: SortKey = isValidSortKey(sort) ? sort : 'default'

  const order = orderMappings[validSort]

  try {
    const { count, rows } = await ProductPattern.findAndCountAll({
      where: { category_id: 1 },
      limit: pageSize,
      offset,
      order,
    })

    const totalPages = Math.ceil(count / pageSize)

    return res.status(200).json({
      data: rows,
      pagination: {
        totalItems: count,
        totalPages,
        currentPage: pageNumber,
        pageSize,
      },
    })
  } catch (error: any) {
    console.error("❌ Błąd pobierania produktów (sukienek):", error.message)
    return res.status(500).json({ error: 'Wystąpił błąd podczas pobierania produktów (sukienek).' })
  }
}

export const getProductPattern = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const product = await ProductPattern.findByPk(req.params.id)
    res.json(product)
  } catch (error) {
    console.error("❌ Błąd pobierania produktu:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}

const isNumberish = (value: any): boolean => {
  if (Number.isInteger(value)) return true
  if (typeof value === 'string') {
    const parsed = Number(value)
    return Number.isInteger(parsed)
  }
  return false
}

export const getProductOptions = async (
  req: Request<{}, {}, {}, { categoryId?: string }>,
  res: Response
) => {
  console.log('📍 Endpoint: /productOptions', req.query)

  const { categoryId } = req.query

  if (!isNumberish(categoryId)) {
    return res.status(400).json({
      error: 'Validation failed',
      details: {
        categoryId: 'Must represent a number',
      },
    })
  }

  try {
    const options = await ProductOptions.findOne({
      where: { categoryId: Number(categoryId) },
    })

    if (!options) {
      return res.status(404).json({ error: 'Nie znaleziono opcji dla tej kategorii.' })
    }

    const filtersIdsString = options.getDataValue('availableFilters')
    const filtersIds: number[] = JSON.parse(filtersIdsString)

    const filters = await Filters.findAll({
      where: {
        id: filtersIds,
      },
    })

    console.log('options', options)
    console.log('filters', filters)

    const responseData = {
      ...options.toJSON(),
      availableFilters: filters,
    }

    return res.status(200).json({ data: responseData })
  } catch (error: any) {
    console.error("❌ Błąd pobierania opcji produktów:", error.message)
    return res.status(500).json({ error: 'Wystąpił błąd podczas pobierania opcji produktów.' })
  }
}

export const getFilterById = async (
  req: Request<{}, {}, {}, { filterId?: string }>,
  res: Response
) => {
  const { filterId } = req.query

  if (!isNumberish(filterId)) {
    return res.status(400).json({
      error: 'Validation failed',
      details: {
        categoryId: 'Must represent a number',
      },
    })
  }

  try {
    const result = await Filters.findByPk(filterId)
    return res.status(200).json({ data: result })
  } catch (error: any) {
    console.error("❌ Błąd pobierania danych o filtrze", error.message)
    return res.status(500).json({ error: 'Wystąpił błąd podczas pobierania danych o filtrze.' })
  }
}

export const getAllFilters = async (
  req: Request<{}, {}, {}, {}>,
  res: Response
) => {
 
  try {
    const result = await Filters.findAll()
    return res.status(200).json({ data: result })
  } catch (error: any) {
    console.error("❌ Błąd pobierania danych o filtrach", error.message)
    return res.status(500).json({ error: 'Wystąpił błąd podczas pobierania danych o filtrach.' })
  }
}

export const getProductStock = async (
  req: Request<{ product_pattern_id: string; size: string }>,
  res: Response
) => {
  try {
    const data = await Product.findOne({
      where: {
        product_pattern_id: req.params.product_pattern_id,
        size: req.params.size,
      },
      attributes: ['stock'],
    })

    res.json(data?.stock ?? 0)
  } catch (error) {
    console.error("❌ Błąd pobierania stanu produktu:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}
