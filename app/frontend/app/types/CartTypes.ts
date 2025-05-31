import { ProductPatternInterface } from "../models/ProductPattern"
import { ProductInterface } from "../models/Product"

export interface DetailsObjFromDb {
  productPattern: ProductPatternInterface,
  products: Array<ProductInterface>
}

export interface RawProductDetails {
  product: ProductInterface,
  products: Array<ProductInterface>,
  pattern: ProductPatternInterface, 
  quantity: number
}

export interface CartItem {
  productId: string
  productPatternId: string
  quantity: number
}

export interface CartState {
  items: CartItem[],
  itemsDetails: Array<RawProductDetails>,
  itemsDetailsLoading: boolean,
  itemsDetailsLoadingError: boolean,
  showCartPopover: boolean,
}