import { ProductPattern } from './models/ProductPattern'
import { Product } from './models/Product'

async function setProductPatternEmptyStocks(productPattern, value) {
  try {
    await productPattern.update({ emptyStocks: value })
  } catch (error) {
    console.log(
      'Nie udało się zaktualizować empty_stocks szablonu produktu',
      productPattern.id,
    )
  }
}

async function handleZeroStock(productPattern) {
  const products = await Product.findAll({
    where: { productPatternId: productPattern.id },
  })
  const stocks = products.map((p) => (p as any).stock)
  const available = stocks.filter((el) => parseInt(el) > 0).length

  const newValue = available ? '0' : '1'
  await setProductPatternEmptyStocks(productPattern, newValue)
}

export async function updateEmptyStocks(product, options) {
  console.log('update empty stocks fn 🚀')

  const productPattern = await ProductPattern.findByPk(product.productPatternId)
  if (!productPattern) return

  product.stock > 0
    ? await setProductPatternEmptyStocks(productPattern, '0')
    : await handleZeroStock(productPattern)
}
