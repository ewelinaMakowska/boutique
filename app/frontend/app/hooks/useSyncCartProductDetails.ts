import { useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../store/store'
import { fetchProductsDetails, setItemsDetails } from '../store/cartSlice'
import { transformItemsDetailsToMatchItems } from '../services/cartServiceHelpers'
import { CartState } from '../types/CartTypes'

export function useSyncCartProductDetails(cartState: CartState) {
  const dispatch = useDispatch<AppDispatch>()
  const prevPatternsIdsRef = useRef<string[]>([])

  useEffect(() => {
    if (cartState.items.length === 0) dispatch(setItemsDetails([]))

    const currentPatternsIds = Array.from(
      new Set(cartState.items.map((item) => item.productPatternId))
    ).sort()
    const prevPatternsIds = prevPatternsIdsRef.current

    const patternsIdsChanged =
      currentPatternsIds.length !== prevPatternsIds.length ||
      currentPatternsIds.some((id, idx) => id !== prevPatternsIds[idx])

    if (patternsIdsChanged && currentPatternsIds.length > 0) dispatch(fetchProductsDetails())

    prevPatternsIdsRef.current = [...currentPatternsIds]

    if (!patternsIdsChanged && cartState.items.length > 0 && cartState.itemsDetails.length > 0) {
      const newDetails = transformItemsDetailsToMatchItems(cartState.items, cartState.itemsDetails)
      dispatch(setItemsDetails(newDetails))
    }
  }, [cartState.items])
}
