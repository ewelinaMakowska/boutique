import { Request, Response } from 'express'
import { Order } from '../models/Order'
import { stripe } from '../services/stripe'

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET

export const handleStripeWebhook = async (req: Request, res: Response) => {
  if (!endpointSecret) {
    console.error('❌ Missing webhook secret')
    return res.status(500).send('Internal error')
  }

  const sig = req.headers['stripe-signature']
  let event

  try {
    event = stripe.webhooks.constructEvent(req.body, sig!, endpointSecret)
  } catch (err: any) {
    console.error('❌ Webhook signature verification failed:', err.message)
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  console.log('Received event:', event.type)

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as any

    console.log('Checkout session:', session)

    const paymentIntentId = session.payment_intent
    if (!paymentIntentId) {
      console.error('❌ No payment_intent found in session')
      return res.status(400).send('No payment_intent found')
    }

    try {
      const paymentIntent =
        await stripe.paymentIntents.retrieve(paymentIntentId)
      console.log('Payment intent status:', paymentIntent.status)

      if (paymentIntent.status === 'succeeded') {
        const orderId = session.metadata?.order_id
        if (!orderId) {
          console.error('❌ No order_id in session metadata')
          return res.status(400).send('No order_id in metadata')
        }

        await Order.update(
          {
            status: 'processing',
            paymentStatus: 'paid',
          },
          { where: { id: orderId } },
        )

        console.log(`Order ${orderId} marked as paid.`)
      }
    } catch (error) {
      console.error('❌ Error handling payment:', error)
      return res.status(500).send('Internal error')
    }
  } else {
    console.log(`Unhandled event type: ${event.type}`)
  }

  res.status(200).send('ok')
}
