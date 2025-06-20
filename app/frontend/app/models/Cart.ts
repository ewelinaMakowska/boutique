import Money from './Money'
import { CartItem, CartState } from '../types/CartTypes'
import ProductDetails from './ProductDetails'

export default class Cart {
  productsRaw: Array<CartItem> = []
  productsDetails: Array<ProductDetails> = []
  estimatedCostOfDelivery = 0

  constructor(cart: CartState) {
    this.productsRaw = [...cart.items]
    this.productsDetails = cart.itemsDetails.map((id) => {
      const quantity = cart.items.find(
        (item) => Number(item.productId) === Number(id.product?.id)
      )?.quantity
      return new ProductDetails(id.product, id.products, id.pattern, quantity)
    })
  }

  get partialSum(): number {
    const ps = this.productsDetails.reduce((sum: Money, item) => {
      const moneyTotalPrice = new Money(item.totalPrice)
      return sum.add(moneyTotalPrice)
    }, new Money(0))
    return ps.toFloat()
  }

  get totalSum(): number {
    const moneyPartialSum = new Money(this.partialSum)
    const moneyCostOfDelivery = new Money(this.estimatedCostOfDelivery)
    return moneyPartialSum.add(moneyCostOfDelivery).toFloat()
  }

  get dataInconsistency(): boolean {
    return this.productsDetails.length !== this.productsRaw.length
  }
}
