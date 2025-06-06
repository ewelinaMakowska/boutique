import { ErrorRounded } from '@mui/icons-material'
import { RawProductDetails } from '../types/CartTypes'
import { OrderProduct, type status, type ShippingOption, RawOrder } from '../types/OrderTypes'
import ProductDetails from './ProductDetails'
import { getCountryName } from '../utils/countries'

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

  get productsCost() {
    return 1
  }

  get shippingCost() {
    return 2
  }

  get totalCost() {
    return 3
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
