import { useSelector, useDispatch } from 'react-redux'
import { type RootState } from '../store/store'
import {
  setItemsDetails,
  setItemsDetailsLoading,
  setItemsDetailsLoadingError
} from '../store/cartSlice'
import qs from 'qs'
import ReqSender from '../api/reqSender'
import { ProductInterface } from '../models/Product'
import { ProductPatternInterface } from '../models/ProductPattern'
import ProductDetails from '../models/ProductDetails'
import { DetailsObjFromDb } from '../types/CartTypes'

export const extractProductsDetailsFromServer = (productPatterns: Array<DetailsObjFromDb>, cartItems): Array<any> => {
  const allProducts = productPatterns.flatMap(obj => obj.products)
  const productsIds = cartItems.map(item => item.productId)
  return allProducts
    .filter(p => productsIds.includes(p.id))
    .map(product => {
      const pattern = productPatterns.find(pp => pp.productPattern.id === product.productPatternId)
      return {
        product,
        products: allProducts,
        pattern: pattern?.productPattern, 
        quantiy: cartItems.find(item => item.productId === product.id)?.quantity ?? 1
      }
    })
}