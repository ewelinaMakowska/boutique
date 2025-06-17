import {
  type ShippingOption,
  type PaymentOption,
  type status,
  NewOrderReqBodyInterface,
  OrderProduct,
} from '../types/OrderTypes'
import { camelCase } from 'lodash'
import { CheckoutItem } from '../services/stripe'
import Money from './Money'

const keysOfOrderFromReq = [
  'payment_method',
  'shipping_method',
  'parcel_locker',
  'client_full_name',
  'client_street_and_number',
  'client_postal_code',
  'client_city',
  'client_country_code',
  'client_phone_prefix',
  'client_phone_number',
  'client_email',
  'client_comments',
]

export const shippingOptionsPrice = {
  inPostDelivery: 19.99,
  inPostParcelLocker: 12.99,
  personalCollection: 0,
} //todo: database table and validation

export default class OrderWrapper {
  products: Array<OrderProduct> = []
  status: status | null = null
  paymentMethod: PaymentOption | null = null
  paymentStatus: string | null = null
  paymentIntentId: string | null = null
  shippingMethod: ShippingOption | null = null
  parcelLocker: string | null = null
  clientId: string | null
  clientFullName: string = ''
  clientStreet: string | null = null
  clientPostalCode: string | null = null
  clientCity: string | null = null
  clientCountryCode: string = ''
  clientPhonePrefix: string = ''
  clientPhoneNumber: string = ''
  clientEmail: string = ''
  clientComments: string | null = null
  id: string | null = null
  currency: string = ''

  constructor(orderFromReq: NewOrderReqBodyInterface) {
    this.clientId = null

    keysOfOrderFromReq.forEach((key) => {
      const camelCaseKey = camelCase(key)
      this[camelCaseKey] = orderFromReq[key]
    })
    if (this.currency === '') this.currency = 'pln'
    this.products = [...orderFromReq.products]
    this.status = 'awaiting_payment'
    this.paymentStatus = 'awaiting_payment'
  }

  get shippingCostCents() {
    return shippingOptionsPrice[this.shippingMethod!] * 100
  }

  get productsForStripeSession(): Array<CheckoutItem> {
    const products = this.products.map((p) => {
      return {
        price_data: {
          currency: this.currency,
          product_data: {
            name: p.model_name,
          },
          unit_amount: Math.round(p.price * 100),
        },
        quantity: p.quantity,
      }
    })

    const shipping = {
      price_data: {
        currency: this.currency,
        product_data: {
          name: 'Dostawa',
        },
        unit_amount: Math.round(this.shippingCostCents),
      },
      quantity: 1,
    }

    return [...products, shipping]
  }

  get productsIds(): Array<string> {
    return this.products.map((p) => p.product_id)
  }

  get productsCostCents(): number {
    const totalPrices = this.products.map((p) => {
      const priceInCents: number = new Money(p.price).toCents()
      return priceInCents * p.quantity
    })
    return Math.round(
      totalPrices.reduce((sum, agr) => {
        return sum + agr
      }, 0),
    )
  }

  get totalPriceAtOrder(): number {
    const price = Math.round(this.productsCostCents + this.shippingCostCents)
    return new Money(price).toFloat()
  }

  static orderProductsIds(orderProducts: Array<OrderProduct>): Array<string> {
    return orderProducts.map((p) => p.product_id)
  }
}
