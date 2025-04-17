import { Request, Response } from 'express'
import { Op } from 'sequelize'

import { Product } from '../models/Product'
import { ProductPattern } from '../models/ProductPattern'
import { ProductOptions } from '../models/ProductOptions'
import { Filters } from '../models/Filters'

import { isNumberish, validateParams } from '../helpers/validation'
import { getSortOrder } from '../helpers/misc'
import { getPaginationBasis, getTotalPages } from '../helpers/pagination'

interface FiltersInterface {
  length: Array<string> | string,
  novelty: boolean | string,
  color: Array<string> | string
}

interface Pagination {
  page: string,
  limit: string
}

interface ProductPatternsQuery {
  categoryId: string,
  sort: string,
}

type FullQuery = ProductPatternsQuery & Pagination & FiltersInterface

const availableCategories = [1]
const availableSortOpts = ['price_asc', 'price_desc', 'old_first', 'new_first', '']
const availableLimits = 'integers'
const availablePages = 'integers'
const availableColors = ['white', 'black', 'grey', 'silver', 'gold', 'beige', 'brown','cream', 'pink', 'violet', 'purple', 'red', 'orange', 'yellow', 'green', 'blue']
const availableLengths = ['mini', 'midi', 'maxi']
const availableNovelties = 'booleans'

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

export const getProductPatterns = async (
  req: Request<{}, {}, {}, FullQuery>,
  res: Response
) => {
  console.log('📍 Endpoint: /products (product patterns)', req.query)
  console.log('REQ query', req.query)

  const { 
    categoryId, 
    sort, 
    page, 
    limit 
  } = req.query

  const permittedFilters = {
    color: availableColors,
    length: availableLengths,
    novelty: availableNovelties
  }

  const permittedParams = {
    categoryId: availableCategories,
    sort: availableSortOpts,
    page: availablePages,
    limit: availableLimits,
    ...permittedFilters
  }
  const { result, details } = validateParams(req.query as unknown as Record<string, unknown>, permittedParams)
    if (!result) {
      console.log(details)
      return res.status(400).json({
        error: 'Validation failed',
        details
    })
  }

  const { offset, pageNumber, pageSize } = getPaginationBasis(page, limit)
  const order = getSortOrder(sort)

  const where: any = {}

  if (categoryId) where.categoryId = Number(categoryId)

/*   if (req.query.color) {
    const colorValues = Array.isArray(req.query.color)
      ? req.query.color
      : req.query.color.split(',')
    if (colorValues.length > 0) where.colors = { [Op.in]: colorValues }
  } */

  if (req.query.length) {
    const lengthValues = Array.isArray(req.query.length)
      ? req.query.length
      : req.query.length.split(',')
  
    if (lengthValues.length > 0) {
      const lengthConditions = lengthValues.map(l => ({
        length: { [Op.like]: `%"${l}"%` }
      }))
  
      where[Op.or] = [...(where[Op.or] || []), ...lengthConditions]
    }
  }
    
  if (req.query.novelty !== undefined) {
    const noveltyValue = req.query.novelty === 'true' ? 1 : 0
    where.novelty = noveltyValue
  }

  try {
    const { count, rows } = await ProductPattern.findAndCountAll({
      where,
      limit: pageSize,
      offset,
      order
    })

    const totalPages = getTotalPages(count, pageSize)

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

export const getProductPattern = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const product = await ProductPattern.findByPk(req.params.id)
    res.json(product)
  } catch (error) {
    console.error("❌ Błąd pobierania produktu:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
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
