import { Request, Response } from 'express'

import { Product } from '../models/Product'
import { ProductPattern } from '../models/ProductPattern'
import { ProductOptions } from '../models/ProductOptions'
import { Filters } from '../models/Filters'

import { validateParams } from '../helpers/validation'

interface FiltersInterface {
  length: Array<string> | string
  novelty: boolean | string
  color: Array<string> | string
}

interface Pagination {
  page: string
  limit: string
}

interface ProductPatternsQuery {
  categoryId: string
  sort: string
}

type FullQuery = ProductPatternsQuery & Pagination & FiltersInterface

type ParamRule =
  | 'objects'
  | 'strings'
  | 'booleans'
  | 'integers'
  | string[]
  | {
      type: 'objects' | 'strings' | 'booleans' | 'integers' | string[]
      allowNull?: boolean
    }

type ParamRules = Record<string, ParamRule>

const availableCategories = ['1', '2', '3']
const availableSortOpts = [
  'price_asc',
  'price_desc',
  'old_first',
  'new_first',
  '',
]
const availableLimits = 'integers'
const availablePages = 'integers'
const availableColors = [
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
const availableLengths = ['mini', 'midi', 'maxi']
const availableNovelties = 'booleans'
const availableSizes = [
  'xxs',
  'xs',
  's',
  'm',
  'l',
  'xl',
  'xxl',
  'xxxl',
  'sm',
  'lg',
  'md',
]

export const getProductPatterns = async (
  req: Request<{}, {}, {}, FullQuery>,
  res: Response,
) => {
  console.log('📍 Endpoint: /products (product patterns)')
  const requiredParams: ParamRules = {
    sort: availableSortOpts,
    page: availablePages,
    limit: availableLimits,
  }

  const permittedParams: ParamRules = {
    ...requiredParams,
    category_id: availableCategories,
    color: availableColors,
    length: availableLengths,
    novelty: availableNovelties,
  }

  const { result, details } = validateParams(
    req.query as unknown as Record<string, unknown>,
    requiredParams,
    permittedParams,
  )

  if (!result) {
    return res.status(400).json({ error: 'Validation failed', details })
  }

  try {
    const { rows, count, page, pageSize } =
      await ProductPattern.indexWithFiltersAndPagination(req.query)

    return res.status(200).json({
      data: rows,
      pagination: {
        totalItems: count,
        totalPages: Math.ceil(count / pageSize),
        currentPage: page,
        pageSize,
      },
    })
  } catch (error: any) {
    console.error('❌ Błąd pobierania produktów:', error.message)
    return res
      .status(500)
      .json({ error: 'Wystąpił błąd podczas pobierania produktów.' })
  }
}

export const getProductsDetails = async (
  req: Request<{}, {}, {}, { ids: string }>,
  res: Response,
) => {
  console.log('📍 Endpoint: /products/details (product patterns)')
  const requiredParams: ParamRules = {
    ids: 'integers',
  }

  const permittedParams: ParamRules = {
    ...requiredParams,
  }

  const { result, details } = validateParams(
    req.query as unknown as Record<string, unknown>,
    requiredParams,
    permittedParams,
  )

  if (!result) {
    return res.status(400).json({ error: 'Validation failed', details })
  }

  try {
    const { rows } = await ProductPattern.productsDetails(req.query)

    return res.status(200).json({
      data: rows,
    })
  } catch (error: any) {
    console.error('❌ Błąd pobierania szczegółów produktów:', error.message)
    return res
      .status(500)
      .json({ error: 'Wystąpił błąd podczas pobierania szczegółów produktów.' })
  }
}

export const getProductPattern = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  console.log('📍 Endpoint: /products/:id')

  const requiredParams: ParamRules = { id: 'integers' }
  const permittedParams: ParamRules = { ...requiredParams }

  const { result, details } = validateParams(
    req.params as unknown as Record<string, unknown>,
    requiredParams,
    permittedParams,
  )

  if (!result)
    return res.status(400).json({ error: 'Validation failed', details })

  try {
    const productPattern = await ProductPattern.findByIdNumber(req.params)
    if (!productPattern)
      return res.status(404).json('No product pattern with given id')

    const products = await Product.indexByProductPatternId(req.params)
    return res.status(200).json({
      data: {
        productPattern,
        products,
      },
    })
  } catch (error) {
    console.error('❌ Błąd pobierania modelu produktu:', error)
    return res
      .status(500)
      .json({ error: 'Wystąpił błąd podczas pobierania modelu produktu.' })
  }
}

export const getProductOptions = async (
  req: Request<{}, {}, {}, { category_id?: string }>,
  res: Response,
) => {
  console.log('📍 Endpoint: /productOptions', req.query)

  const requiredParams: ParamRules = { category_id: 'integers' }
  const permittedParams: ParamRules = { ...requiredParams }

  const { result, details } = validateParams(
    req.query as unknown as Record<string, unknown>,
    requiredParams,
    permittedParams,
  )

  if (!result) {
    return res.status(400).json({ error: 'Validation failed', details })
  }

  try {
    const options = await ProductOptions.findOneForCategoryId(req.query)
    if (!options)
      return res
        .status(404)
        .json({ error: 'Nie znaleziono opcji dla tej kategorii.' })

    const filtersIdsString: string = options.availableFilters as string
    const filtersIds: number[] = JSON.parse(filtersIdsString)

    const filters = await Filters.index({ id: filtersIds })

    const responseData = {
      ...options,
      availableFilters: filters.rows,
    }

    return res.status(200).json({ data: responseData })
  } catch (error: any) {
    console.error('❌ Błąd pobierania opcji produktów:', error.message)
    return res
      .status(500)
      .json({ error: 'Wystąpił błąd podczas pobierania opcji produktów.' })
  }
}

export const getProductStock = async (
  req: Request<{ productPatternId: string; size: string }>,
  res: Response,
) => {
  console.log('📍 Endpoint: /productStock', req.query)

  const requiredParams: ParamRules = {
    product_pattern_id: 'integers',
  }
  const permittedParams: ParamRules = {
    ...requiredParams,
    size: availableSizes,
    color: availableColors,
  }

  const { result, details } = validateParams(
    req.query as unknown as Record<string, unknown>,
    requiredParams,
    permittedParams,
  )

  if (!result) {
    return res.status(400).json({ error: 'Validation failed', details })
  }

  try {
    const data = await Product.findOneByColorAndSize(req.query)
    if (data) return res.status(200).json({ data })
    return res.status(404).json('No product found')
  } catch (error) {
    console.error('❌ Błąd pobierania stanu produktu:', error)
    res.status(500).json({ message: 'Błąd serwera', error })
  }
}

export const getFilterById = async (
  req: Request<{}, {}, {}, { filter_id?: string }>,
  res: Response,
) => {
  console.log('📍 Endpoint: /filters', req.query)

  const requiredParams: ParamRules = { id: 'integers' }
  const permittedParams: ParamRules = { ...requiredParams }

  const { result, details } = validateParams(
    req.query as unknown as Record<string, unknown>,
    requiredParams,
    permittedParams,
  )

  if (!result) {
    return res.status(400).json({ error: 'Validation failed', details })
  }

  try {
    const response = await Filters.getById(req.query)
    return res.status(200).json({ data: response })
  } catch (error: any) {
    console.error('❌ Błąd pobierania danych o filtrze', error.message)
    return res
      .status(500)
      .json({ error: 'Wystąpił błąd podczas pobierania danych o filtrze.' })
  }
}

export const getAllFilters = async (
  req: Request<{}, {}, {}, {}>,
  res: Response,
) => {
  console.log('📍 Endpoint: /filters', req.query)

  const permittedParams: ParamRules = {
    id: 'integers',
    name: Filters.availableNames,
  }
  const requiredParams: ParamRules = {}

  const { result, details } = validateParams(
    req.query as unknown as Record<string, unknown>,
    requiredParams,
    permittedParams,
  )

  if (!result)
    return res.status(400).json({ error: 'Validation failed', details })

  try {
    const response = await Filters.index(req.query)
    return res.status(200).json({ data: response })
  } catch (error: any) {
    console.error('❌ Błąd pobierania danych o filtrach', error.message)
    return res
      .status(500)
      .json({ error: 'Wystąpił błąd podczas pobierania danych o filtrach.' })
  }
}
