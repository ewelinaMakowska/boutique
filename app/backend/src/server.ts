import express from 'express'
import cors from 'cors'
import './models/modelsRegistration'
import { convertQueryToSnakeCase } from './middleware/convertQueryToSnakeCase'
import { initAssociations } from './models/index'
import helmet from 'helmet'
import rateLimit from './rateLimit'

const app = express()
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept'],
  }),
)
app.use(helmet())
app.use(rateLimit)

const stripeRoutes = require('./routes/stripeRoutes')
app.use('/api/stripe', stripeRoutes)

app.use(express.json())
app.use(convertQueryToSnakeCase)

const productRoutes = require('./routes/productRoutes')
const filterRoutes = require('./routes/filterRoutes')
const langRoutes = require('./routes/langRoutes')
const orderRoutes = require('./routes/orderRoutes')

app.use('/api/products', productRoutes)
app.use('/api/filters', filterRoutes)
app.use('/api/lang', langRoutes)
app.use('/api/orders', orderRoutes)

initAssociations()

app.listen(5000, () =>
  console.log(`Backend działa na ${process.env.BACKEND_URL}`),
)
