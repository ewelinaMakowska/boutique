import * as express from 'express'
import * as stripeController from '../controllers/stripeController'

const router = express.Router()

router.post(
  '/webhook',
  express.raw({ type: 'application/json' }),
  stripeController.handleStripeWebhook,
)

export = router
