import { type ShippingOption, type PaymentOption, type status, NewOrderReqBodyInterface, OrderProduct } from "../types/OrderTypes"
import { camelCase } from "lodash"
import { CheckoutItem } from "../services/stripe"

const keysOfOrderFromReq = ['payment_method', 'shipping_method', 'parcel_locker', 'client_full_name', 'client_street_and_number', 'client_postal_code', 'client_city', 'client_country_code', 'client_phone_prefix', 'client_phone_number', 'client_email', 'client_comments']

export default class OrderWrapper {
  products: Array<OrderProduct> = []
  status: status = 'awaiting_payment'
  paymentMethod: PaymentOption | null = null
  shippingMethod: ShippingOption | null = null
  parcelLocker: string | null = null
  totalPriceAtOrder: string | null = null
  clientId: string | null
  clientFullName: string = ''
  clientStreetAndNumber: string | null = null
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

    keysOfOrderFromReq.forEach(key => {
      const camelCaseKey = camelCase(key)
      this[camelCaseKey] = orderFromReq[key]
    })
    if (this.currency === '') this.currency = 'pln'
    this.products = [...orderFromReq.products]
    this.totalPriceAtOrder = orderFromReq.totalCost
  }

  get productsForStripeSession (): Array<CheckoutItem> {
    return this.products.map(p => {
      return {
         price_data: {
          currency: this.currency,
          product_data: {
            name: p.model_name
          },
          unit_amount: Math.round(p.price*100)
        },
        quantity: p.quantity
      }
    })
  }

  get productsIds (): Array<string> {
    return this.products.map(p => p.product_id)
  }

  static orderProductsIds (orderProducts: Array<OrderProduct>): Array<string> {
    return orderProducts.map(p => p.product_id)
  }
}


