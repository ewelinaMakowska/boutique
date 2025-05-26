import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setCart } from './cartSlice'
import { loadCartFromStorage, saveCartToStorage } from './localStorageHelpers'
import type { RootState } from './store'

export default function useCartLocalStorageSync() {
  const dispatch = useDispatch()
  const cart = useSelector((state: RootState) => state.cart)

  useEffect(() => {
    const loaded = loadCartFromStorage()
    if (loaded) {
      dispatch(setCart(loaded))
    }
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    saveCartToStorage(cart)
  }, [cart])
}
