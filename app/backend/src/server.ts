const express = require('express')
const cors = require('cors')
const sequelize = require('./config/database')
require('./models/modelsRegistration') 
const productRoutes = require('./routes/productRoutes')
const { getAllFilters } = require('./controllers/productController')
const langRoutes = require('./routes/langRoutes')
import { convertQueryToSnakeCase } from './middleware/convertQueryToSnakeCase'

const app = express()
app.use(cors())
app.use(express.json())
app.use(convertQueryToSnakeCase)

app.use('/api/products', productRoutes)
app.use('/api/products/:id', productRoutes)
app.use('/api/products/stock/:product_pattern_id/:size', productRoutes)
app.use('/api/products/options', productRoutes)

app.use('/api/filters', getAllFilters)

app.use('/api/lang', langRoutes)


app.listen(5000, () => console.log('Backend działa na http://localhost:5000'))
