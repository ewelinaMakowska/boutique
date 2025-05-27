import ProductPattern from "./ProductPattern"
import Product from './Product'

export default class ProductDetails {
  price: number
  product: Product
  productPattern: ProductPattern
  quantity: number
 
  constructor (product, products, productPattern, quantity = null) {
    console.log('constructor', productPattern instanceof ProductPattern)
    this.product = product

/*     const stringified = JSON.stringify(productPattern)
    const parsed = JSON.parse(stringified)
    this.productPattern = new ProductPattern (parsed) */

    this.productPattern = new ProductPattern({productPattern, products})

    this.quantity = quantity || 1
    this.price = this.productPattern.variantPrice(this.product.id)

    console.log('this', this)
  }
}