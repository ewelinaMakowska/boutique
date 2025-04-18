const express = require('express')
const { 
  getAllFilters, 
} = require('../controllers/filterController')

const router = express.Router()

router.get('/', getAllFilters)

module.exports = router