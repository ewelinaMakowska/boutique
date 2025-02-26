const express = require('express')
const { 
  getProductPattern, 
  getProductStock, 
  getProductPatterns
} = require('../controllers/productController')

const router = express.Router()

router.get('/', getProductPatterns)
router.get('/stock/:product_pattern_id/:size', getProductStock)
router.get('/:id/pattern', getProductPattern)

module.exports = router