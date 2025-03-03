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
    logging: true,
    pool: {
      max: 10,
      min: 0,
      acquire: 60000,
      idle: 10000,
    },
    retry: {
      max: 5,
      match: [
        /ECONNREFUSED/,
        /ETIMEDOUT/,
        /EHOSTUNREACH/,
        /EPIPE/,
        /SequelizeConnectionError/,
        /SequelizeConnectionRefusedError/,
      ],
    },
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
