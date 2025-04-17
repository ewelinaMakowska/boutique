import { Request, Response } from 'express'

import { Product } from '../models/Product'
import { ProductPattern } from '../models/ProductPattern'
import { ProductOptions } from '../models/ProductOptions'
import { Filters } from '../models/Filters'

import { isNumberish, validateParams } from '../helpers/validation'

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

  const { result, details } = validateParams(req.query as unknown as Record<string, unknown>, {
    category_id: availableCategories,
    sort: availableSortOpts,
    page: availablePages,
    limit: availableLimits,
    color: availableColors,
    length: availableLengths,
    novelty: availableNovelties,
  })

  if (!result) {
    return res.status(400).json({ error: 'Validation failed', details })
  }

  try {
    const { rows, count, page, pageSize } = await ProductPattern.indexWithFiltersAndPagination(req.query)

    return res.status(200).json({
      data: rows,
      pagination: {
        totalItems: count,
        totalPages: Math.ceil(count / pageSize),
        currentPage: page,
        pageSize
      }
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
  req: Request<{}, {}, {}, { category_id?: string }>,
  res: Response
) => {
  console.log('📍 Endpoint: /productOptions', req.query)

  const { category_id } = req.query

  if (!isNumberish(category_id)) {
    return res.status(400).json({
      error: 'Validation failed',
      details: {
        categoryId: 'Must represent a number',
      },
    })
  }

  try {
    const options = await ProductOptions.findOne({
      where: { categoryId: Number(category_id) },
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
  req: Request<{}, {}, {}, { filter_id?: string }>,
  res: Response
) => {
  const { filter_id } = req.query

  if (!isNumberish(filter_id)) {
    return res.status(400).json({
      error: 'Validation failed',
      details: {
        categoryId: 'Must represent a number',
      },
    })
  }

  try {
    const result = await Filters.findByPk(filter_id)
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
