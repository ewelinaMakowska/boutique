import { ProductPattern } from './models/ProductPattern'
import { Product } from './models/Product'

export async function updateEmptyStocks(product, options) {
  console.log('update empty stocks fn 🚀')

  const productPattern = await ProductPattern.findByPk(
    product.productPatternId,
    {
      include: [{ model: Product, as: 'products' }],
    },
  )

  if (!productPattern) return

  const products: Array<Product> = productPattern.products || []
  const hasAvailableStock = products.some(
    (p: Product) => parseInt((p as any).stock) > 0,
  )

  const newValue = hasAvailableStock ? '0' : '1'

  await productPattern.update({ emptyStocks: newValue })
}
