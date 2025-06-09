import * as express from 'express'
import * as orderController from '../controllers/orderController'

const router = express.Router()

router.get('/new', orderController.createNewOrder)

export = router
