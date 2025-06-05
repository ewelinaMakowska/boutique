import { RawProductDetails } from '../types/CartTypes'
import { OrderProduct, type status } from '../types/OrderTypes'
import ProductDetails from './ProductDetails'

export const companyAddress = 'ul. Kwiatowa 1, Nibylandia'

export const shippingOptions = [
  { 
    text: 'Kurier Inpost',
    price: 19.99,
    value: 'inpostDelivery'
  },
  { 
    text: 'Paczkomat Inpost',
    price: 12.99,
    value: 'inpostParcelLocker'
  },
  { 
    text: `Odbiór osobisty (pod adresem: ${companyAddress})`,
    price: 0,
    value: 'personalCollection'
  }
]

const shippingOptionsValues = shippingOptions.map(opt => opt.value)

export default class Order {
  products: Array<OrderProduct>
  status: status
  paymentMethod: string
  shippingMethod: typeof shippingOptionsValues
  parcelLocker: string | null
  clientFullName: string
  clientStreetAndNumber: string
  clientPostalCode: string
  clientCity: string
  clientCountry: string | null
  clientPhoneNumber: string
  clientEmail: string
  clientComments: string | null

  constructor(products: Array<RawProductDetails>) {
    if (products.length === 0) {
      const error = new Error('order must have at least 1 product')
      throw error
    }

    this.products = products.map((p) => {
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
    this.status = 'new'
  }

  get address () : string {
    return `${this.clientStreetAndNumber}, ${this.clientPostalCode} ${this.clientCity}, ${this.clientCountry}`
  }

  get productsCost () {
    return 1
  }

  get shippingCost () {
    return 2
  }

  get totalCost () {
    return 3
  }
}
