import { Request, Response } from 'express'

import { Product } from '../models/Product'
import { ProductPattern } from '../models/ProductPattern'
import { ProductOptions } from '../models/ProductOptions'
import { Filters } from '../models/Filters'

import { isNumberish, validateParams } from '../helpers/validation'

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