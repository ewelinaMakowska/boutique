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
  fullName: string
  email: string
  phone: string
  street: string
  postalCode: string
  city: string
  country: string
  comments?: string
}