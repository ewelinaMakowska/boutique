import * as express from 'express'
import * as orderController from '../controllers/orderController'

const router = express.Router()

router.post('/new', orderController.createNewOrder)

export = router
