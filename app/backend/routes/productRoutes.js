const express = require('express')
const { getAllProducts, getProduct, getProductStock } = require('../controllers/productController')

const router = express.Router()

router.get('/', getAllProducts)
router.get('/:id', getProduct)
router.get('/:id/stock', getProductStock)


module.exports = router