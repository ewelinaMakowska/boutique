import ProductPattern, { SourceObjInterface } from "./ProductPattern"
import Product from './Product'

export default class ProductDetails {
  price: number
  product: Product
  productPattern: ProductPattern
  quantity: number
 
  constructor (product: Product, products: Array<Product>, productPattern: SourceObjInterface, quantity: number | null = null) {
    this.product = product
    this.productPattern = new ProductPattern({productPattern, products})
    this.quantity = quantity || 1
    this.price = this.productPattern.variantPrice(this.product.id)
  }
}