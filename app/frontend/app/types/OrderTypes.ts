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
  clientPhone: string
  clientStreetAndNumber: string
  clientPostalCode: string
  clientCity: string
  clientCountry: string
  clientComments?: string
}