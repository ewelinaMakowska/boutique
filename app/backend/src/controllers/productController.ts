import { Request, Response } from 'express'
import type { Order } from 'sequelize'
import { Product } from '../models/Product'
import { ProductPattern } from '../models/ProductPattern'
import { ProductOptions } from '../models/ProductOptions'
import { Filters } from '../models/Filters'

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
  categoryId?: string,
  sort: string,
  page: string,
  limit: string
}

export const getProductPatterns = async (
  req: Request<{}, {}, {}, ProductPatternsQuery>,
  res: Response
) => {
  console.log('📍 Endpoint: /products (product patterns)', req.query)
  //permitted params: page, limit, categoryId

  let { categoryId, sort, page, limit } = req.query

  console.log('PAGE', page)
  const pageNumber = parseInt(page || '1')
  const pageSize = parseInt(limit || '10')
  const _categoryId = parseInt(categoryId || '1')

  const offset = (pageNumber - 1) * pageSize

  if (!sort) sort = 'default'

  const orderMappings = {
    default: [['createdAt', 'DESC'], ['id', 'ASC']],
    price_asc: [['price', 'ASC'], ['id', 'ASC']],
    price_desc: [['price', 'DESC'], ['id', 'ASC']],
    old_first: [['createdAt', 'ASC'], ['id', 'ASC']],
  }

  type SortKey = keyof typeof orderMappings
  const isValidSortKey = (key: string): key is SortKey => key in orderMappings
  const validSort: SortKey = isValidSortKey(sort) ? sort : 'default'

  const order: any = orderMappings[validSort]

  try {
    const { count, rows } = await ProductPattern.findAndCountAll({
      where: { categoryId: _categoryId },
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

interface filters {
  length: [],
  novelty: boolean,
  color: []
}

interface pagination {
  page: string,
  limit: string
}

interface DressesQuery {
  sort?: string,
  filters: filters,
  pagination: pagination
}
export const getDresses = async (
  req: Request<{}, {}, {}, DressesQuery>,
  res: Response
) => {
  console.log('📍 Endpoint: /products (product patterns - dresses)', req.query)
  //permitted params: page, limit, categoryId
  //+ filters: length, novelty, color
  //category id wiadomo jakie

  let { sort, filters, pagination } = req.query
  let { length, novelty, color } = filters
  let { limit, page } = pagination

  const pageNumber = parseInt(page || '1')
  const pageSize = parseInt(limit || '10')

  const offset = (pageNumber - 1) * pageSize

  if (!sort) sort = 'default'

  const orderMappings: Record<string, Order> = {
    default: [['createdAt', 'DESC'], ['id', 'ASC']],
    price_asc: [['price', 'ASC'], ['id', 'ASC']],
    price_desc: [['price', 'DESC'], ['id', 'ASC']],
    old_first: [['createdAt', 'ASC'], ['id', 'ASC']],
  }

  type SortKey = keyof typeof orderMappings
  const isValidSortKey = (key: string): key is SortKey => key in orderMappings
  const validSort: SortKey = isValidSortKey(sort) ? sort : 'default'

  const order = orderMappings[validSort]

  try {
    const { count, rows } = await ProductPattern.findAndCountAll({
      where: { categoryId: 1 },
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
        productPatternId: req.params.product_pattern_id,
        size: req.params.size,
      },
      attributes: ['stock'],
    })

    res.json((data as any)?.stock ?? 0)
  } catch (error) {
    console.error("❌ Błąd pobierania stanu produktu:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}
