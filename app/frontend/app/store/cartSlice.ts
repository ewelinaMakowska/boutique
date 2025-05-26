import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface CartItem {
  productId: string
  productPatternId: string
  quantity: number
}

export interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<CartItem>) {
      const item = action.payload
      const existing = state.items.find(i => i.productId === item.productId)
      if (existing) {
        existing.quantity += item.quantity
      } else {
        state.items.push(item)
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.productId !== action.payload)
    },
    changeQuantity(state, action: PayloadAction<{ productId: string, quantity: number }>) {
      const item = state.items.find(i => i.productId === action.payload.productId)
      if (item) {
        item.quantity = action.payload.quantity
      }
    },
    clearCart(state) {
      state.items = []
    },
    setCart(state, action: PayloadAction<CartState>) {
      return action.payload
    }
  },
})

export const { addToCart, removeFromCart, changeQuantity, clearCart, setCart } = cartSlice.actions
export default cartSlice.reducer
