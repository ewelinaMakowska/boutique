export interface orderProductCore {
  product_id: string,
  model_id: string,
  price: string | number,
  total_price: string | number,
  quantity: string | number,
}

export interface newOrderReqBodyInterface {
  products: Array<orderProductCore>,
  paymentMethod: string,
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

export interface newOrderReqInterface {
  body: newOrderReqBodyInterface
}

export interface QuantityAndPriceVerificationResult {
  result: boolean,
  issue?: null | 'internal_error' | 'quantity_unavailable' | 'inconsistent_price' | 'product_unavailable',
  available_quantity?: number,
  problematic_product_id?: string,
  expected_quantity?: number
  expected_price? : number,
  real_price?: number
}