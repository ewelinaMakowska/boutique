import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setCartItems } from './cartSlice'
import { loadCartItemsFromStorage, saveCartItemsToStorage } from './localStorageHelpers'
import type { RootState } from './store'

export default function useCartLocalStorageSync() {
  const dispatch = useDispatch()
  const cart = useSelector((state: RootState) => state.cart)

  useEffect(() => {
    const items = loadCartItemsFromStorage()
    if (items) {
      dispatch(setCartItems(items))
    }
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    saveCartItemsToStorage(cart)
  }, [cart])
}
