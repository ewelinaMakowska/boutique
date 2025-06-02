import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'
import type { CartState } from '../types/CartTypes'
import { loadCartItemsFromStorage } from './localStorageHelpers'

const preloadedCart: CartState = {
  items: loadCartItemsFromStorage(),
  itemsDetails: [],
  itemsDetailsLoading: false,
  itemsDetailsLoadingError: false,
  showCartPopover: false,
}

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: {
    cart: preloadedCart,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export default store
