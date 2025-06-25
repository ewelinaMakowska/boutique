import dotenv from 'dotenv'
dotenv.config()

interface DBConfig {
  username?: string
  password?: string
  database?: string
  host?: string
  port?: string
  dialect: 'mysql' | 'postgres' | 'sqlite' | 'mariadb' | 'mssql'
  logging: boolean
}

interface Config {
  development: DBConfig
}

const config: Config = {
  development: {
    username: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    logging: false,
  },
}

export default config
