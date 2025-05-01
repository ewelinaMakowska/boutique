
import '../src/models/modelsRegistration'
import sequelize from '../src/config/database'
import { Product } from '../src/models/Product'
import 'dotenv/config'

async function main() {
  await sequelize.authenticate();
  console.log('🔌 Połączono z bazą danych')

  const product = await Product.findByPk(11)
  if (product) {
    await product.update({ stock: 0 })
    console.log('✅ Zaktualizowano produkt:', (product as any).id)
  } else {
    console.log('❌ Nie znaleziono produktu')
  }

  await sequelize.close()
}

main().catch((e) => {
  console.error('❌ Błąd w konsoli:', e)
})

//npx ts-node scripts/console.ts