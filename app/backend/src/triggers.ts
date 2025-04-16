const { Product } = require('./models/Product')
const { ProductPattern } = require('./models/ProductPattern')

export async function updateEmptyStocks(productId) {
  console.log('update empty stocks fn 🚀')

  const product = await Product.findByPk(productId)
  if (!product) return

  const productPattern = await ProductPattern.findByPk(product.productPatternId)
  if (!productPattern) return

  const emptyStocks = JSON.parse(productPattern.emptyStocks ?? '[]')
  const contains = emptyStocks.includes(product.size ?? '')

  if (product.stock === 0) {
    if (!contains && product.size) {
      emptyStocks.push(product.size)
      await productPattern.update({ emptyStocks })
    }
  } else {
    if (contains && product.size) {
      const filtered = emptyStocks.filter(el => el !== product.size)
      await productPattern.update({ emptyStocks: filtered })
    }
  }
}
