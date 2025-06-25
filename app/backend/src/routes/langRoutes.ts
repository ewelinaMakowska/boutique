import express from 'express'
import { getLangMappings } from '../controllers/langController'

const router = express.Router()

router.get('/', getLangMappings)

export default router
