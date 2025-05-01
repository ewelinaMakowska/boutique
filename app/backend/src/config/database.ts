import * as dotenv from 'dotenv'
import { Sequelize } from 'sequelize'

dotenv.config()

const sequelize = new Sequelize(
  process.env.MYSQL_DATABASE!,
  process.env.MYSQL_USER!,
  process.env.MYSQL_PASSWORD!,
  {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '3306', 10),
    dialect: 'mysql',
    logging: true,
  }
);

export async function connectToDB(): Promise<void> {
  try {
    await sequelize.authenticate();
    console.log('✅ Połączono z bazą danych!');
  } catch (error) {
    console.error('❌ Błąd połączenia z bazą:', error)
  }
}

export default sequelize
