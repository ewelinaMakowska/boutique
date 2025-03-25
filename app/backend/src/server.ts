const express = require('express')
const cors = require('cors')
const sequelize = require('./config/database')
const productRoutes = require('./routes/productRoutes')
const { getAllFilters } = require('./controllers/productController')

const app = express()
app.use(cors())
app.use(express.json())

/* sequelize.sync({ alter: false })
  .then(() => console.log("✅ Synchronizacja wykonana!"))
  .catch((err: Error) => console.error("❌ Błąd synchronizacji:", err)) */

app.use('/api/products', productRoutes)
app.use('/api/products/:id', productRoutes)
app.use('/api/products/stock/:product_pattern_id/:size', productRoutes)
app.use('/api/products/options', productRoutes)

app.use('/api/filters', getAllFilters)


app.listen(5000, () => console.log('Backend działa na http://localhost:5000'))
