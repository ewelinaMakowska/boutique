require('dotenv').config()
const { Sequelize } = require('sequelize')

const sequelize = new Sequelize(
  process.env.MYSQL_DATABASE,
  process.env.MYSQL_USER,
  process.env.MYSQL_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    logging: false, // Wyłącza logi SQL (opcjonalnie)
  }
)

async function connectToDB () {
  try {
    await sequelize.authenticate()
    console.log('✅ Połączono z bazą danych!')
  } catch (error) {
    console.error('❌ Błąd połączenia z bazą:', error)
  }
}

connectToDB()

module.exports = sequelize
