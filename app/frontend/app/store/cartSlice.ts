import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface CartItem {
  productId: string
  productPatternId: string
  quantity: number
}

export interface CartState {
  items: CartItem[],
  itemsDetailsLoading: boolean,
  showCartPopover: boolean,
  userInteractedWithPopover: boolean,
  timeSinceUserInteractedWithPopover: number
}

const initialState: CartState = {
  items: [],
  itemsDetailsLoading: false,
  showCartPopover: false,
  userInteractedWithPopover: false,
  timeSinceUserInteractedWithPopover: 0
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
    setItemsDetailsLoading(state, action: PayloadAction<boolean>) {
      return {
        ...state,
        itemsDetailsLoading: action.payload
      }
    },
    clearCart(state) {
      state.items = []
    },
    setCart(state, action: PayloadAction<CartState>) {
      return action.payload
    },
    setShowCartPopover(state, action: PayloadAction<boolean>) {
      return {
        ...state,
        showCartPopover: action.payload
      }
    },
    setUserInteractedWithPopover(state, action: PayloadAction<boolean>) {
      return {
        ...state,
        userInteractedWithPopover: action.payload
      }
    },
  },
})

export const { addToCart, removeFromCart, changeQuantity, clearCart, setCart, setItemsDetailsLoading, setShowCartPopover, setUserInteractedWithPopover } = cartSlice.actions
export default cartSlice.reducer
