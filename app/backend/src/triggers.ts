const Product = require('./models/Product')
const ProductPattern = require('./models/ProductPattern')

export async function updateEmptyStocks(productId: number) {
  console.log('update empty stocks fn 🚀')

  const product: typeof Product | null = await Product.findByPk(productId)
  if (!product) return

  const productPattern: typeof ProductPattern | null = await ProductPattern.findByPk(product.productPatternId)
  if (!productPattern) return

  const emptyStocks = JSON.parse(productPattern.emptyStocks)
  const contains = emptyStocks.find((el: string) => el === product.size)

  if (product.stock === 0) {
    if (!contains) emptyStocks.push(product.size)
    await productPattern.update({ emptyStocks })
  } else {
    if (contains) await productPattern.update(emptyStocks.filter((el: string) => el === product.size))
  }
}
