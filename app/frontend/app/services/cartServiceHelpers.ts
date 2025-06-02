import { DetailsObjFromDb, RawProductDetails, CartItem } from '../types/CartTypes'

export const extractProductsDetailsFromServer = (
  productPatterns: Array<DetailsObjFromDb>,
  cartItems: Array<CartItem>
): Array<RawProductDetails> => {
  const allProducts = productPatterns.flatMap((obj) => obj.products)
  const productsIds = cartItems.map((item) => item.productId)
  return allProducts
    .filter((p) => productsIds.includes(p.id))
    .map((product) => {
      const pattern = productPatterns.find(
        (pp) => pp.productPattern.id === product.productPatternId
      )
      return {
        product,
        products: allProducts,
        pattern: pattern?.productPattern,
        quantity: cartItems.find((item) => item.productId === product.id)?.quantity ?? 1,
      }
    })
}

export const transformItemsDetailsToMatchItems = (
  cartItems: Array<CartItem>,
  cartItemsDetails: Array<RawProductDetails>
): Array<RawProductDetails> => {
  const result = cartItems.map((ct) => {
    const detailsObj = cartItemsDetails.find((cid) => cid.pattern.id === ct.productPatternId)
    const product = detailsObj.products.find((p) => p.id === ct.productId)
    return {
      product,
      products: detailsObj.products,
      pattern: detailsObj.pattern,
      quantity: ct.quantity,
    }
  })
  return result
}
