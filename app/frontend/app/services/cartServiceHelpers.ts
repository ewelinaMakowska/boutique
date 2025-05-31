import { DetailsObjFromDb, RawProductDetails, CartItem } from '../types/CartTypes'

export const extractProductsDetailsFromServer = (productPatterns: Array<DetailsObjFromDb>, cartItems: Array<CartItem>): Array<any> => {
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

export const createProductsDetailsFromPatterns = (productPatternsFromState: Array<RawProductDetails>, cartItems: Array<CartItem>): Array<RawProductDetails> => {
  cartItems.map(ct => {

  })
}