import express from 'express'
import cors from 'cors'
import './models/modelsRegistration'
import { convertQueryToSnakeCase } from './middleware/convertQueryToSnakeCase'
import { initAssociations } from './models/index'
import helmet from 'helmet'
import rateLimit from './rateLimit'

import stripeRoutes from './routes/stripeRoutes'
import productRoutes from './routes/productRoutes'
import filterRoutes from './routes/filterRoutes'
import langRoutes from './routes/langRoutes'
import orderRoutes from './routes/orderRoutes'

const app = express()

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept'],
  })
)
app.use(helmet())
app.use(rateLimit)

app.use('/api/stripe', stripeRoutes)

app.use(express.json())
app.use(convertQueryToSnakeCase)

app.use('/api/products', productRoutes)
app.use('/api/filters', filterRoutes)
app.use('/api/lang', langRoutes)
app.use('/api/orders', orderRoutes)

initAssociations()

app.listen(5000, () =>
  console.log(`Backend działa na ${process.env.BACKEND_URL}`)
)
