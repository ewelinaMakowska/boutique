import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setCartItems } from './cartSlice'
import { loadCartFromStorage, saveCartToStorage } from './localStorageHelpers'
import type { RootState } from './store'

export default function useCartLocalStorageSync() {
  const dispatch = useDispatch()
  const cart = useSelector((state: RootState) => state.cart)

  useEffect(() => {
    const loaded = loadCartFromStorage()
    if (loaded) {
      const items = loaded.items
      dispatch(setCartItems(items || []))
    }
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    saveCartToStorage(cart)
  }, [cart])
}
