import Money from './Money'
import { CartItem, CartState } from '../store/cartSlice'
import ProductDetails from './ProductDetails'
export interface RawProductDetails {
  product: Record<string, unknown>,
  products: Array<Record<string, unknown>>,
  pattern: Record<string, unknown>, 
  quantiy: number
}
export default class Cart {
  productsRaw: Array<CartItem> = []
  productsDetails: Array<ProductDetails> = []
  estimatedCostOfDelivery: number = 0

  constructor(cart: CartState) {
    this.productsRaw = [...cart.items]
    this.productsDetails = cart.itemsDetails.map(id => { 
        const quantity = cart.items.find(item => item.productId === id.product.id)?.quantity
        return new ProductDetails(id.product, id.products, id.pattern, quantity )
      }
    )
  }

  get partialSum (): number {
    const ps = this.productsDetails.reduce((sum: Money, item) => {
    const moneyTotalPrice = new Money(item.totalPrice)
    return sum.add(moneyTotalPrice)
    }, new Money(0))
    return ps.toFloat()
  }

  get totalSum () : number {
    const moneyPartialSum = new Money(this.partialSum)
    const moneyCostOfDelivery = new Money(this.estimatedCostOfDelivery)
    return moneyPartialSum.add(moneyCostOfDelivery).toFloat()
  }

  get dataInconsistency () : boolean {
    return this.productsDetails.length !== this.productsRaw.length
  }
}
