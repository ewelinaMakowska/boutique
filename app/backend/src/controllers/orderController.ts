import { Request, Response } from 'express'
import {
  countryCodesArray,
  countryPhonePrefixesArray,
} from '../helpers/countries'
import { orderProductCore, NewOrderReqBodyInterface, NewOrderReqInterface, QuantityAndPriceVerificationResult } from '../types/OrderTypes'
import { Order } from '../models/Order'
import OrderWrapper from '../models/OrderWrapper'

import { ProductPattern } from '../models/ProductPattern'
import { ProductOptions } from '../models/ProductOptions'

import { validateParams, type ParamType } from '../helpers/validation'
import { availableShippingMethods, availablePaymentMethods } from '../types/OrderTypes'
import { createNewSession } from '../services/stripe'

const availableCountryCodes = countryCodesArray
const availablePhonePrefixes = countryPhonePrefixesArray.map((el) => '+' + el)

export const createNewOrder = async (
  req: NewOrderReqInterface,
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

  if (!result) {
    return res.status(400).json({ error: 'Validation failed', details })
  }

  console.log('products', req.body.products)

  const verificationResult = await Order.verifyProductsValidity(req.body.products)
  if (!verificationResult.result) return res.status(409).json({ error: 'Data inconsistency', details: verificationResult })

  const newOrder = new OrderWrapper(req.body)

  console.log('newOrder', newOrder)
  console.log('prods', newOrder.products)

  const responseData: Record<string, any> = {}

  try {
    const session = await createNewSession(newOrder.paymentMethod!, newOrder.productsForStripeSession)
    responseData.url = session.url
  } catch (error) {
    console.log(error)
    return res.status(500).json({ error: 'Failed to create payment session' })
  }

  console.log('response', responseData)

  // zmniejszyć quantity produktów

/*   try {
    await Order.addOrderWithTranscation(newOrder)
  } catch(error) {
    console.log(error)
    return res.status(500).json({ error: 'Failed to create order' })
  } */


 
  //wysłać odpowiedź 200
}
