import { Request, Response } from 'express'
import {
  countryCodesArray,
  countryPhonePrefixesArray,
} from '../helpers/countries'
import { OrderProductCore, NewOrderReqBodyInterface, NewOrderReqInterface, QuantityAndPriceVerificationResult } from '../types/OrderTypes'
import { Order } from '../models/Order'
import OrderWrapper from '../models/OrderWrapper'

import { ProductPattern } from '../models/ProductPattern'
import { ProductOptions } from '../models/ProductOptions'
import { Product } from '../models/Product'

import { validateParams, type ParamType } from '../helpers/validation'
import { availableShippingMethods, availablePaymentMethods } from '../types/OrderTypes'
import { createNewSession } from '../services/stripe'
import sequelize from '../config/database'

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
    total_cost: { type: 'strings' as ParamType, allowNull: false },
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

  const newOrder = new OrderWrapper(req.body)

  try {
    const resp = await Product.verifyAndReserve(newOrder.products)
    if (!resp.verificationResult.result) return res.status(409).json({ error: 'Data inconsistency', details: resp.verificationResult })
  } catch (error) {
    return res.status(500).json({ error: 'Failed to verify order', details: error })
  }

  const responseData: any = {}

  console.log('newOrder.productsForStripeSession', newOrder.productsForStripeSession)

  try {
    const session = await createNewSession(newOrder.paymentMethod!, newOrder.productsForStripeSession)
    responseData.url = session.url
  } catch (error) {
    console.log(error)
    return res.status(500).json({ error: 'Failed to create payment session' })
  }

  try {
    await Order.addOrderWithTranscation(newOrder)
  } catch(error) {
    console.log(error)
    return res.status(500).json({ error: 'Failed to create order', details: error })
  }

  return res.status(200).json({ message: 'Utworzono zamówienie'})

  //utwórz zamówienie
  //utwórz sesję stripe

 /*  console.log('products', req.body.products)
  let verificationResult
  try {
    verificationResult = await Order.verifyProductsValidity(req.body.products)
  } catch (error) {
    return res.status(500).json({ error: 'Failed to verify order' })
  }

  if (!verificationResult.result) return res.status(409).json({ error: 'Data inconsistency', details: verificationResult })

  const newOrder = new OrderWrapper(req.body)

  console.log('newOrder', newOrder)
  console.log('prods', JSON.stringify(newOrder.productsForStripeSession))

  const responseData: Record<string, any> = {} */
/* 
  try {
    const session = await createNewSession(newOrder.paymentMethod!, newOrder.productsForStripeSession)
    responseData.url = session.url
  } catch (error) {
    console.log(error)
    return res.status(500).json({ error: 'Failed to create payment session' })
  }

  console.log('response', responseData)

  console.log('type', typeof verificationResult.db_products[0], verificationResult.db_products[0] instanceof Product)

  const db_products = verificationResult.db_products

 */

  // zmniejszyć quantity produktów

/*   try {
    await Order.addOrderWithTranscation(newOrder)
  } catch(error) {
    console.log(error)
    return res.status(500).json({ error: 'Failed to create order' })
  } */


 
  //wysłać odpowiedź 200
}
