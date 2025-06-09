import { Request, Response } from 'express'

import { Product } from '../models/Product'
import { ProductPattern } from '../models/ProductPattern'
import { ProductOptions } from '../models/ProductOptions'

import { validateParams } from '../helpers/validation'

export const createNewOrder = async (
  req: Request<{}, {}, {}>,
  res: Response,
) => {
  console.log('📍 Endpoint: /orders/new')
  const requiredParams = {
  }

  const permittedParams = {
    ...requiredParams,
  }

  const { result, details } = validateParams(
    req.query as unknown as Record<string, unknown>,
    requiredParams,
    permittedParams,
  )

  //najpierw trzeba sprawdzić czy ceny i ilości produktów w bazie się zgadzają
    //jeżeli tak to 
      //utworzyć nowe zamówienie ze statusem new
      //rozpocząć nową sesję płatności
      //wysłać odpowiedź 200

    //jeżeli nie to wysłać odpowiedź 409

  if (!result) {
    return res.status(400).json({ error: 'Validation failed', details })
  }
  
}