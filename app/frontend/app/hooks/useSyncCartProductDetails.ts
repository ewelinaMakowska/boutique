import { useEffect, useState, useRef } from 'react'
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../store/store'
import { fetchProductsDetails, setItemsDetails, setItemsDetailsLoadingError } from '../store/cartSlice'
import { transformItemsDetailsToMatchItems } from '../services/cartServiceHelpers'
import { CartState } from '../types/CartTypes'

export function useSyncCartProductDetails(cartState: CartState) {
  const dispatch = useDispatch<AppDispatch>()
  const prevPatternsIdsRef = useRef<string[]>([])
  const [dataInconsistency, setDataInconsistency] = useState(cartState.itemsDetails.length !== cartState.items.length)

  console.log('CART', cartState)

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

  useEffect(() => {
    console.log('hook use effect', cartState)
    if ((cartState.items.length > 0 && cartState.itemsDetailsLoadingError) || dataInconsistency) {
      console.log('if, fetching...', cartState)
      dispatch(fetchProductsDetails())
        .unwrap()
        .then(data => {
          console.log('data', data)
          dispatch(setItemsDetails(data))
          setDataInconsistency(data.length !== cartState.items.length)
          dispatch(setItemsDetailsLoadingError(false))
          console.log('end', cartState)
        })
        .catch(error => {
          dispatch(setItemsDetailsLoadingError(true))
        })
    }
  }, [cartState.items, cartState.itemsDetailsLoadingError, dataInconsistency])
}

