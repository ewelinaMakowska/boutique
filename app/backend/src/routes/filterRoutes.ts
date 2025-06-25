import express from 'express'
import { getAllFilters } from '../controllers/filterController'

const router = express.Router()

router.get('/', getAllFilters)

export default router
