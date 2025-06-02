import { Request, Response } from 'express'
import { Filters } from '../models/Filters'
import { validateParams } from '../helpers/validation'

export const getFilterById = async (
  req: Request<{}, {}, {}, { filter_id?: string }>,
  res: Response,
) => {
  console.log('📍 Endpoint: /filters', req.query)
  const requiredParams = { id: 'numbers' }
  const permittedParams = { ...requiredParams }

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

  const permittedParams = {
    id: 'integers',
    name: Filters.availableNames,
  }
  const requiredParams = {}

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
