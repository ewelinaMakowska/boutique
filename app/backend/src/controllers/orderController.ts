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

interface orderProductCore {
  product_id: string,
  model_id: string,
  price: string | number,
  total_price: string | number,
  quantity: string | number,
}

interface newOrderReqBodyInterface {
  products: Array<orderProductCore>,
  paymentMethod: string,
  shippingMethod: string,
  parcelLocker: string | null,
  clientFullName: string,
  clientStreetAndNumber: string | null,
  clientPostalCode: string | null,
  clientCity: string | null,
  clientCountryCode: string,
  clientPhonePrefix: string,
  clientPhoneNumber: string,
  clientEmail: string,
  clientComments: string | null,
}

interface newOrderReqInterface {
  body: newOrderReqBodyInterface
}

export const createNewOrder = async (
  req: newOrderReqInterface,
  res: Response,
) => {
  console.log('📍 Endpoint: /orders/new')
  const requiredParams = {
    products: { type: 'objects' as ParamType, allowNull: false },
    payment_method: availablePaymentMethods,
    shipping_method: availableShippingMethods,
    parcel_locker: { type: 'strings' as ParamType, allowNull: true },
    client_full_name: { type: 'strings' as ParamType, allowNull: false },
    client_street_and_number: { type: 'strings' as ParamType, allowNull: true },
    client_postal_code: { type: 'strings' as ParamType, allowNull: true },
    client_city: { type: 'strings' as ParamType, allowNull: true },
    client_country_code: availableCountryCodes,
    client_phone_prefix: availablePhonePrefixes,
    client_phone_number: { type: 'strings' as ParamType, allowNull: false },
    client_email: { type: 'strings' as ParamType, allowNull: false },
    client_comments: { type: 'strings' as ParamType, allowNull: true },
  }

  const permittedParams = {
    ...requiredParams,
  }

  const { result, details } = validateParams(
    req.body as unknown as Record<string, unknown>,
    requiredParams,
    permittedParams,
  )

  console.log('products', req.body.products)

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
