const express = require('express')
const { 
  getAllProductsPatterns, 
  getProductPattern, 
  getProductStock, 
} = require('../controllers/productController')

const router = express.Router()

router.get('/', getAllProductsPatterns)
router.get('/stock/:product_pattern_id/:size', getProductStock)
router.get('/:id/pattern', getProductPattern)

module.exports = router