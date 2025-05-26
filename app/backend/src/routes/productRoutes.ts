import * as express from 'express'
import * as productController from '../controllers/productController'

const router = express.Router()

router.get('/', productController.getProductPatterns)
router.get('/stock', productController.getProductStock)
router.get('/:id/pattern', productController.getProductPattern)
router.get('/details', productController.getProductsDetails)
router.get('/options', productController.getProductOptions)

export = router
