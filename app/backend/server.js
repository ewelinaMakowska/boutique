const express = require('express')
const cors = require('cors')
//const SomethingRoutes = require('./routes/something')

const app = express()
app.use(cors())
app.use(express.json())

//app.use('/api/something', SomethingRoutes)

app.listen(5000, () => console.log('Backend działa na http://localhost:5000'))
