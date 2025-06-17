export interface OrderProductCore {
  product_id: string,
  model_id: string,
  price: string | number,
  total_price: string | number,
  quantity: string | number,
}

export interface OrderProduct {
  product_id: string
  model_id: string
  model_name: string
  price: number
  total_price: number
  quantity: number
  size: string
  color: string
  image_url: string
}

export interface NewOrderReqBodyInterface {
  products: Array<OrderProduct>,
  paymentMethod: string,
  totalCost: string,
  shippingMethod: string,
  parcelLocker: string | null,
  clientFullName: string,
  clientStreetAndNumber: string | null,
  clientPostalCode: string | null,
  clientCity: string | null,
  clientCountryCode: string,
  clientPhonePrefix: string,
  clientPhoneNumber: string,
  clientEmail: string,
  clientComments: string | null,
}

export interface NewOrderReqInterface {
  body: NewOrderReqBodyInterface
}

export interface QuantityAndPriceVerificationResult {
  result: boolean,
  issue?: null | 'internal_error' | 'quantity_unavailable' | 'inconsistent_price' | 'product_unavailable',
  available_quantity?: number,
  problematic_product_id?: string,
  expected_quantity?: number
  expected_price? : number,
  real_price?: number
  db_products?: Array<any>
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

export const availablePaymentMethods = ['blik', 'card', 'p24'] as const
export const availableShippingMethods = [
  'inPostDelivery',
  'inPostParcelLocker',
  'personalCollection',
] as const
export const orderStatuses = [
  'awaiting_payment',
  'paid',
  'payment_failed',
  'cancelled',
  'processing',
  'shipped',
  'delivered',
  'closed',
  'refunded',
  'expired',
  'returned',
  'complained',
  'return_requested',
  'waiting_for_return',
  'return_received',
  'return_rejected',
  'annulled',
] as const
export const orderStatusGroups = {
  payment: ['awaiting_payment', 'paid', 'payment_failed'],
  processing: ['processing', 'cancelled', 'expired'],
  shipping: ['shipped', 'delivered'],
  returnFlow: [
    'return_requested',
    'waiting_for_return',
    'return_received',
    'returned',
    'return_rejected',
  ],
  complaint: ['complained'],
  closure: ['refunded', 'closed', 'annulled'],
}

export const paymentStatuses = [
  'unpaid',
  'pending',
  'authorized',
  'captured',
  'failed',
  'refunded',
  'partially_refunded',
  'cancelled',
  'expired',
  'chargeback',
  'disputed',
] as const

export type ShippingOption = (typeof availableShippingMethods)[number]
export type PaymentOption = (typeof availablePaymentMethods)[number]
export type status = (typeof orderStatuses)[number]