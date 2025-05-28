import { ProductPatternInterface } from "../models/ProductPattern"
import { ProductInterface } from "../models/Product"

export interface DetailsObjFromDb {
  productPattern: ProductPatternInterface,
  products: Array<ProductInterface>
}