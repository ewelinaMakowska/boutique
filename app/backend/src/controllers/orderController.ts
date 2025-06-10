import { Request, Response } from 'express'
import {
  countryCodesArray,
  countryPhonePrefixesArray,
} from '../helpers/countries'

import { Product } from '../models/Product'
import { ProductPattern } from '../models/ProductPattern'
import { ProductOptions } from '../models/ProductOptions'

import { validateParams, type ParamType } from '../helpers/validation'

const availablePaymentMethods = ['blik', 'card', 'p24']
const availableShippingMethods = [
  'inPostDelivery',
  'inPostParcelLocker',
  'personalCollection',
]
const availableCountryCodes = countryCodesArray
const availablePhonePrefixes = countryPhonePrefixesArray.map((el) => '+' + el)

export const createNewOrder = async (
  req: Request<{}, {}, {}>,
  res: Response,
) => {
  console.log('📍 Endpoint: /orders/new')
  const requiredParams = {
    products: { type: 'objects' as ParamType, allowNull: false },
    paymentMethod: availablePaymentMethods,
    shippingMethod: availableShippingMethods,
    parcelLocker: { type: 'strings' as ParamType, allowNull: true },
    clientFullName: { type: 'strings' as ParamType, allowNull: false },
    clientStreetAndNumber: { type: 'strings' as ParamType, allowNull: true },
    clientPostalCode: { type: 'strings' as ParamType, allowNull: true },
    clientCity: { type: 'strings' as ParamType, allowNull: true },
    clientCountryCode: availableCountryCodes,
    clientPhonePrefix: availablePhonePrefixes,
    clientPhoneNumber: { type: 'strings' as ParamType, allowNull: false },
    clientEmail: { type: 'strings' as ParamType, allowNull: false },
    clientComments: { type: 'strings' as ParamType, allowNull: true },
  }

  const permittedParams = {
    ...requiredParams,
  }

  const { result, details } = validateParams(
    req.body as unknown as Record<string, unknown>,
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
