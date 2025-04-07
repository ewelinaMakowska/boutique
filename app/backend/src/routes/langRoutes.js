const express = require('express')
const { 
  getLangMappings, 
} = require('../controllers/langController')

const router = express.Router()

router.get('/', getLangMappings)

module.exports = router