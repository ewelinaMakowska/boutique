import { configureStore } from '@reduxjs/toolkit'
import cartReducer, { CartState } from './cartSlice'
import { loadCartFromStorage } from './localStorageHelpers'

const preloadedCart: CartState = loadCartFromStorage() ?? { items: [] }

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
