import { DetailsObjFromDb, RawProductDetails, CartItem } from '../types/CartTypes'

export const extractProductsDetailsFromServer = (
  productPatterns: Array<DetailsObjFromDb>,
  cartItems: Array<CartItem>
): Array<RawProductDetails> => {
  const allProducts = productPatterns
    .flatMap((obj) => obj.products)
    .map((el) => {
      el.id = el.id.toString()
      return el
    })
  const productsIds: Array<string> = cartItems.map((item) => item.productId.toString())

  const det = allProducts
    .filter((p) => productsIds.includes(p.id.toString()))
    .map((product) => {
      const pattern = productPatterns.find(
        (pp) => pp.productPattern.id.toString() === product.productPatternId.toString()
      )
      return {
        product,
        products: allProducts,
        pattern: pattern?.productPattern,
        quantity:
          cartItems.find((item) => item.productId.toString() === product.id.toString())?.quantity ??
          1,
      }
    })
  return det
}

export const transformItemsDetailsToMatchItems = (
  cartItems: Array<CartItem>,
  cartItemsDetails: Array<RawProductDetails>
): Array<RawProductDetails> => {
  const result = cartItems.map((ct) => {
    const detailsObj = cartItemsDetails.find(
      (cid) => cid.pattern.id.toString() === ct.productPatternId.toString()
    )
    const product = detailsObj?.products.find((p) => p.id.toString() === ct.productId.toString())
    if (!product) {
      
    }
    const finalProduct = {
      ...product,
      id: product.id.toString(),
    }

    return {
      product: finalProduct,
      products: detailsObj.products,
      pattern: detailsObj.pattern,
      quantity: ct.quantity,
    }
  })
  return result
}
