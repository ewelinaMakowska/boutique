import { Response } from 'express'
import { Order, sendableAttributes } from '../models/Order'
import OrderWrapper from '../models/OrderWrapper'
import { Product } from '../models/Product'
import {
  availableShippingMethods,
  availablePaymentMethods,
  NewOrderEndpointResponse,
} from '../types/OrderTypes'
import { validateParams, type ParamType } from '../helpers/validation'
import { stripe } from '../services/stripe'

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET

export const handleStripeWebhook = (req, res) => {
  const sig = req.headers['stripe-signature']
  let event

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret)
  } catch (err: any) {
    console.error('❌ Błąd weryfikacji webhooka:', err.message)
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    console.log('✅ Płatność zakończona:', session.id)
    //update order
  } else {
    console.log(`📦 Niezarejestrowany typ eventu: ${event.type}`)
  }

  res.status(200).send('ok')
}

