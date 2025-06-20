import * as express from 'express'
import * as stripeController from '../controllers/stripeController'
import cors from 'cors'

const router = express.Router()

router.post(
  '/webhook',
  cors(),
  express.raw({ type: 'application/json' }),
  stripeController.handleStripeWebhook,
)

export = router
