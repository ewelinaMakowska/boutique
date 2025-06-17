export interface OrderProduct {
  productId: string
  modelId: string
  modelName: string
  price: number
  totalPrice: number
  size: string | null
  color: string | null
  quantity: number
  imageUrl: string
}

export type status =
  | 'new'
  | 'draft'
  | 'awaiting_payment'
  | 'paid'
  | 'paymentFailed'
  | 'cancelled'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'refunded'

export interface ClientDataFormValues {
  clientFullName: string
  clientEmail: string
  clientPhonePrefix: string
  clientPhoneNumber: string
  clientStreetAndNumber: string
  clientPostalCode: string
  clientCity: string
  clientCountryCode: string
  clientComments: string
}

export const companyAddress = 'ul. Kwiatowa 1, Nibylandia'

export const shippingOptions = [
  {
    text: 'Kurier InPost',
    price: 19.99,
    value: 'inPostDelivery',
  },
  {
    text: 'Paczkomat InPost',
    price: 12.99,
    value: 'inPostParcelLocker',
  },
  {
    text: `Odbiór osobisty (pod adresem: ${companyAddress})`,
    price: 0,
    value: 'personalCollection',
  },
] as const
export type ShippingOption = (typeof shippingOptions)[number]['value']

export const paymentOptions = [
  {
    text: 'BLIK',
    value: 'blik',
  },
  {
    text: 'Karta płatnicza',
    value: 'card',
  },
  {
    text: 'Przelew elektroniczny',
    value: 'p24',
  },
] as const
export type PaymentOption = (typeof paymentOptions)[number]['value']

export interface RawOrder {
  products: Array<OrderProduct>
  status: status
  paymentMethod: PaymentOption | ''
  shippingMethod: ShippingOption | ''
  parcelLocker: string | null
  clientFullName: string
  clientStreetAndNumber: string
  clientPostalCode: string
  clientCity: string
  clientCountryCode: string
  clientPhonePrefix: string
  clientPhoneNumber: string
  clientEmail: string
  clientComments: string | null
}

export interface NewOrderEndpointResponse {
  message: string | null
  error: Record<string, unknown> | string | null,
  code: number | null,
  details: {
    paymentUrl: string | null
    order: {
      id: string 
      status: status 
      paymentMethod: PaymentOption 
      shippingMethod: ShippingOption
      products: Array<any>
      totalPriceAtOrder: number
      currency: string,
      parcelLockerId: string | null
      clientFullName: string | null
      clientStreet: string | null
      clientPostalCode: string | null
      clientCity: string | null
      clientCountryCode: string | null
      clientComments: string | null
    } | null
    error: any
  }
}