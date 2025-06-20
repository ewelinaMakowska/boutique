import { useEffect, useState, useRef } from 'react'
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../store/store'
import {
  fetchProductsDetails,
  setItemsDetails,
  setItemsDetailsLoadingError,
} from '../store/cartSlice'
import { transformItemsDetailsToMatchItems } from '../services/cartServiceHelpers'
import { CartState } from '../types/CartTypes'

export function useSyncCartProductDetails(cartState: CartState) {
  const dispatch = useDispatch<AppDispatch>()
  const prevPatternsIdsRef = useRef<string[]>([])
  const [dataInconsistency, setDataInconsistency] = useState(
    cartState.itemsDetails.length !== cartState.items.length
  )

  useEffect(() => {
    if (cartState.items.length === 0) {
      dispatch(setItemsDetails([]))
      return
    }

    const currentPatternsIds = Array.from(
      new Set(cartState.items.map((item) => item.productPatternId.toString()))
    ).sort()
    const prevPatternsIds = prevPatternsIdsRef.current

    const patternsIdsChanged =
      currentPatternsIds.length !== prevPatternsIds.length ||
      currentPatternsIds.some((id, idx) => id !== prevPatternsIds[idx])

    prevPatternsIdsRef.current = [...currentPatternsIds]

    if (patternsIdsChanged) {
      dispatch(fetchProductsDetails())
      return
    }

    const allProductsCovered = cartState.items.every((item) =>
      cartState.itemsDetails.some(
        (detail) =>
          detail.pattern.id.toString() === item.productPatternId.toString() &&
          detail.products.some((p) => p.id.toString() === item.productId.toString())
      )
    )

    if (allProductsCovered && cartState.itemsDetails.length > 0) {
      const newDetails = transformItemsDetailsToMatchItems(
        cartState.items,
        cartState.itemsDetails
      )
      dispatch(setItemsDetails(newDetails))
    }
  }, [cartState.items])

  useEffect(() => {
    if ((cartState.items.length > 0 && cartState.itemsDetailsLoadingError) || dataInconsistency) {
      dispatch(fetchProductsDetails())
        .unwrap()
        .then((data) => {
          dispatch(setItemsDetails(data))
          setDataInconsistency(data.length !== cartState.items.length)
          dispatch(setItemsDetailsLoadingError(false))
        })
        .catch(() => {
          dispatch(setItemsDetailsLoadingError(true))
        })
    }
  }, [cartState.items, cartState.itemsDetailsLoadingError, dataInconsistency])
}
