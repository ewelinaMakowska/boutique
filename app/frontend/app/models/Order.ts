import { ErrorRounded } from '@mui/icons-material'
import { RawProductDetails } from '../types/CartTypes'
import { OrderProduct, type status, type ShippingOption, RawOrder, shippingOptions } from '../types/OrderTypes'
import ProductDetails from './ProductDetails'
import { getCountryName } from '../utils/countries'
import Money from './Money'

export default class Order {
  products: Array<OrderProduct> = []
  status: status
  paymentMethod: string
  shippingMethod: ShippingOption['value'] | ''
  parcelLocker: string | null
  clientFullName: string
  clientStreetAndNumber: string
  clientPostalCode: string
  clientCity: string
  clientCountryCode: string = 'PL'
  clientPhonePrefix: string = '+48'
  clientPhoneNumber: string | null
  clientEmail: string
  clientComments: string | null

  constructor(products?: Array<RawProductDetails>, rawOrder?: RawOrder) {
    if (!products) {
      const error = new Error('muszą być przekazane produkty')
      throw Error
    }

    if (rawOrder) Object.assign(this, rawOrder)

    this.status = 'new'
    this.deserializeRawProducts(products)
  }

  get clientCountry (): string {
    return getCountryName(this.clientCountryCode)
  }

  get clientAddress(): string | null {
    if (!this.clientStreetAndNumber || !this.clientPostalCode || !this.clientCity || !this.clientCountry) return null
    return `${this.clientStreetAndNumber}, ${this.clientPostalCode} ${this.clientCity}, ${this.clientCountry}`
  }

  get productsCost(): number {
    if (!this.hasProducts) return 0
    const ps = this.products.reduce((sum: Money, item) => {
      const moneyTotalPrice = new Money(item.totalPrice)
      return sum.add(moneyTotalPrice)
    }, new Money(0))
    return ps.toFloat()
  }

  get shippingCost(): number {
    if (!this.shippingMethod) return 0
    return shippingOptions.find(item => item.value === this.shippingMethod)?.price
  }

  get totalCost(): number {
    const pcm = new Money(this.productsCost)
    const scm = new Money(this.shippingCost)
    return pcm.add(scm).toFloat()
  }

  get hasProducts(): boolean {
    return this.products.length > 0
  }

  get clientFullPhoneNumber(): string {
    return this.clientPhonePrefix + this.clientPhoneNumber
  }

  get hasInternationalShipping ():boolean {
    if (this.shippingMethod === 'personalCollection') return false
    if (this.clientCountryCode === 'Polska') return false
    return true
  }

  deserializeRawProducts(rawProducts: Array<RawProductDetails>) {
    console.log('rawProds', rawProducts)
    this.products = rawProducts.map((p) => {
      const details = new ProductDetails(p.product, p.products, p.pattern, p.quantity)
      return {
        productId: details.product.id,
        modelId: details.productPattern.id,
        modelName: details.productPattern.name,
        price: details.price,
        totalPrice: details.totalPrice,
        quantity: details.quantity,
        size: details.product.size,
        color: details.product.color,
        imageUrl: details.productPattern.image,
      }
    })
  }
}
