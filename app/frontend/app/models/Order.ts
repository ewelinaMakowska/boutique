import { ErrorRounded } from '@mui/icons-material'
import { RawProductDetails } from '../types/CartTypes'
import {
  OrderProduct,
  type status,
  type ShippingOption,
  type PaymentOption,
  RawOrder,
  shippingOptions,
} from '../types/OrderTypes'
import ProductDetails from './ProductDetails'
import { getCountryName } from '../utils/countries'
import Money from './Money'
import { convertObjToSnakeCaseRecursively } from '../utils/common'

const inPostCountries = ['PL', 'FR', 'ES', 'PT', 'IT', 'BE', 'NL', 'LU']

const sendableAttributes = [
  'products',
  'paymentMethod',
  'shippingMethod',
  'parcelLocker',
  'clientFullName',
  'clientStreetAndNumber',
  'clientPostalCode',
  'clientCity',
  'clientCountryCode',
  'clientPhonePrefix',
  'clientPhoneNumber',
  'clientEmail',
  'clientComments',
]

export default class Order {
  products: Array<OrderProduct> = []
  status: status
  paymentMethod: PaymentOption | ''
  shippingMethod: ShippingOption | ''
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

  get clientCountry(): string {
    return getCountryName(this.clientCountryCode)
  }

  get clientAddress(): string | null {
    if (
      !this.clientStreetAndNumber ||
      !this.clientPostalCode ||
      !this.clientCity ||
      !this.clientCountry
    )
      return null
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
    return shippingOptions.find((item) => item.value === this.shippingMethod)?.price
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

  get hasInternationalShipping(): boolean {
    if (this.shippingMethod === 'personalCollection') return false
    if (this.clientCountryCode === 'Polska') return false
    return true
  }

  get hasClientName(): boolean {
    return !['', null].includes(this.clientFullName)
  }

  get hasClientEmail(): boolean {
    return !['', null].includes(this.clientEmail)
  }

  get hasShippingMethod(): boolean {
    return ![null, ''].includes(this.shippingMethod)
  }

  get hasPaymentMethod(): boolean {
    return ![null, ''].includes(this.paymentMethod)
  }

  get hasClientCountry(): boolean {
    return ![null, ''].includes(this.clientCountry)
  }

  get hasInPostCountry(): boolean {
    if (!this.hasClientCountry) return false
    return inPostCountries.includes(this.clientCountryCode)
  }

  get hasClientPhoneNumber(): boolean {
    return ![null, ''].includes(this.clientPhoneNumber)
  }

  get hasParcelLockerSelected(): boolean {
    return ![null, ''].includes(this.parcelLocker)
  }

  get isParcelLockerDeliveryPossible(): boolean {
    return this.hasInPostCountry && this.hasClientPhoneNumber && this.hasParcelLockerSelected
  }

  get hasClientCity(): boolean {
    return ![null, ''].includes(this.clientCity)
  }

  get hasClientPostalCode(): boolean {
    return ![null, ''].includes(this.clientPostalCode)
  }

  get hasClientStreetAndNumber(): boolean {
    return ![null, ''].includes(this.clientStreetAndNumber)
  }

  get hasClientAddress(): boolean {
    return (
      this.hasClientCountry &&
      this.hasClientCity &&
      this.hasClientPostalCode &&
      this.hasClientStreetAndNumber
    )
  }

  get isDeliveryByCourierPossible(): boolean {
    return this.hasClientAddress && this.hasClientPhoneNumber
  }

  get hasBasicDeliveryData(): boolean {
    return (
      this.hasShippingMethod && this.hasClientName && this.hasClientEmail && this.hasClientCountry
    )
  }

  get hasBasicData(): boolean {
    return this.hasBasicDeliveryData && this.hasPaymentMethod
  }

  get hasParcelLockerShipping(): boolean {
    return this.hasShippingMethod && this.shippingMethod === 'inPostParcelLocker'
  }

  get hasShippingByCourier(): boolean {
    return this.hasShippingMethod && this.shippingMethod === 'inPostDelivery'
  }

  get isDeliveryDataOk(): boolean {
    if (!this.hasBasicDeliveryData) return false
    if (this.shippingMethod === 'personalCollection') return true
    if (this.hasParcelLockerShipping) return this.isParcelLockerDeliveryPossible
    if (this.hasShippingByCourier) return this.isDeliveryByCourierPossible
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

  static sendable(data: RawOrder, totalCost: number) {
    const sendableObj: any = {}
    sendableAttributes.forEach((el) => (sendableObj[el] = data[el]))
    sendableObj.totalCost = totalCost.toString()
    return JSON.stringify(convertObjToSnakeCaseRecursively(sendableObj))
  }
}
