import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2025-05-28.basil' })
import { PaymentOption } from '../types/OrderTypes'

export interface CheckoutItem {
  price_data: {
    currency: string
    product_data: {
      name: string,
      id: string,
      modelId: string
    }
    unit_amount: number //in cents
  }
  quantity: number
}

export const createNewSession = async (paymentMethod: PaymentOption, items: Array<CheckoutItem>) => {
  try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: [paymentMethod],
        line_items: [...items],
        mode: 'payment', // payment / subscription / setup
        success_url: 'https://belle_and_co.pl/checkout?payment_success=true&session_id={CHECKOUT_SESSION_ID}',
        cancel_url: 'https://belle_and_co.pl/checkout?payment_annulled',
      })
      return session //contains url to redirect user to 
    } catch (error) {
      console.log(error)
      throw error
    }
}