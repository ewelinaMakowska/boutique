const express = require('express')
const cors = require('cors')
const sequelize = require('./config/database')
const Product = require('./models/Product')
//const SomethingRoutes = require('./routes/something')

const app = express()
app.use(cors())
app.use(express.json())

sequelize.sync({ alter: true })
  .then(() => console.log("✅ Tabela `products` gotowa!"))
  .catch(err => console.error("❌ Błąd synchronizacji:", err))

//app.use('/api/something', SomethingRoutes)

app.listen(5000, () => console.log('Backend działa na http://localhost:5000'))
