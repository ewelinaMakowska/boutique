import ProductPattern, { ProductPatternInterface } from "./ProductPattern"
import { ProductInterface } from './Product'

export default class ProductDetails {
  price: number
  product: ProductInterface
  productPattern: ProductPattern
  quantity: number
 
  constructor (product: ProductInterface, products: Array<ProductInterface>, productPattern: ProductPatternInterface, quantity: number | null = null) {
    this.product = product
    this.productPattern = new ProductPattern({ productPattern, products })
    this.quantity = quantity || 1
    this.price = this.productPattern.variantPrice(this.product.id)
  }

  get displaySize () {
    return ProductPattern.mapLetterSize(this.product.size)
  }
}