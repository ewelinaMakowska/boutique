import { RawProductDetails } from "../types/CartTypes"
import ProductDetails from "./ProductDetails"

interface OrderProduct {
  productId: string,
  modelId: string,
  modelName: string,
  price: number,
  totalPrice: number,
  size: string | null
  color: string | null
  quantity: number
}

export default class Order {
  products: Array<OrderProduct>
  status: 'new' | 'draft' | 'awaiting_payment' | 'paid' | 'paymentFailed' | 'cancelled' | 'processing' | 'shipped' | 'delivered' | 'refunded'
  paymentMethod: string
  shippingMethod: string
  clientAddress: string
  clientName: string
  clientPhoneNumber: string
 
  constructor (products: Array<RawProductDetails> ) {
    if (products.length === 0) {
      const error = new Error('order must have at least 1 product')
      throw error
    }

    this.products = products.map(p => {
      const details = new ProductDetails(p.product, p.products, p.pattern, p.quantity)
      return {
        productId: details.product.id,
        modelId: details.productPattern.id,
        modelName: details.productPattern.name,
        price: details.price,
        totalPrice: details.totalPrice,
        quantity: details.quantity,
        size: details.product.size,
        color: details.product.color
      }
    })
    this.status = 'new'
  }

  get productsCost () {
    return 1
  }

  get shippingCost () {
    return 2
  }

  get totalCost () {
    return 3
  }
}
