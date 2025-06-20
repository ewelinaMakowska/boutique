import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import ReqSender from '../api/reqSender'
import qs from 'qs'
import type { RootState } from './store'
import { CartItem, CartState, RawProductDetails } from '../types/CartTypes'
import { extractProductsDetailsFromServer } from '../services/cartServiceHelpers'

const initialState: CartState = {
  items: [],
  itemsDetails: [],
  itemsDetailsLoading: false,
  itemsDetailsLoadingError: false,
  showCartPopover: false,
}

export const fetchProductsDetails = createAsyncThunk<
  RawProductDetails[], //type of return value
  void, //type of arguments
  { state: RootState }
>('cart/fetchProductsDetails', async (_, { getState, rejectWithValue }) => {
  console.log('fetchProductsDetails')
  try {
    const state = getState()
    const cartItems = state.cart.items
    const patternIds = Array.from(new Set(cartItems.map((item) => item.productPatternId)))
    const query = { ids: patternIds }
    const queryString = qs.stringify(query, { arrayFormat: 'repeat' })
    const res = await ReqSender.sendGetClient('products/details', queryString)
    if (res && res.data) return extractProductsDetailsFromServer(res.data, cartItems)
    return []
  } catch (error: any) {
    return rejectWithValue(error)
  }
})

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCartItems(state, action: PayloadAction<Array<CartItem>>) {
      return {
        ...state,
        items: action.payload,
      }
    },
    addToCart(state, action: PayloadAction<CartItem>) {
      const item = action.payload
      const existing = state.items.find((i) => i.productId.toString() === item.productId.toString())

      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.productId.toString() === item.productId.toString()
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          ),
        }
      } else {
        return {
          ...state,
          items: [...state.items, item],
        }
      }
    },
    removeFromCart(state, action: PayloadAction<CartItem>) {
      const item = action.payload
      const existing = state.items.find((i) => i.productId.toString() === item.productId.toString())
      if (!existing) return state

      const newQuantity = existing.quantity - 1
      if (newQuantity < 0) return state

      if (newQuantity === 0) {
        return {
          ...state,
          items: state.items.filter((el) => el.productId.toString() !== item.productId.toString()),
        }
      } else {
        return {
          ...state,
          items: state.items.map((el) =>
            el.productId.toString() === item.productId.toString()
              ? { ...el, quantity: newQuantity }
              : el
          ),
        }
      }
    },
    changeQuantity(state, action: PayloadAction<{ productId: string; quantity: number }>) {
      const item = state.items.find(
        (i) => i.productId.toString() === action.payload.productId.toString()
      )
      if (item) {
        item.quantity = action.payload.quantity
      }
    },
    setItemsDetails(state, action: PayloadAction<Array<any>>) {
      return {
        ...state,
        itemsDetails: action.payload,
      }
    },
    setItemsDetailsLoading(state, action: PayloadAction<boolean>) {
      return {
        ...state,
        itemsDetailsLoading: action.payload,
      }
    },
    setItemsDetailsLoadingError(state, action: PayloadAction<boolean>) {
      return {
        ...state,
        itemsDetailsLoadingError: action.payload,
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
        showCartPopover: action.payload,
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsDetails.pending, (state) => {
        state.itemsDetailsLoading = true
        state.itemsDetailsLoadingError = false
      })
      .addCase(fetchProductsDetails.fulfilled, (state, action) => {
        state.itemsDetails = action.payload
        state.itemsDetailsLoading = false
      })
      .addCase(fetchProductsDetails.rejected, (state, action) => {
        state.itemsDetailsLoading = false
        state.itemsDetailsLoadingError = true
      })
  },
})

export const {
  setCartItems,
  addToCart,
  removeFromCart,
  changeQuantity,
  clearCart,
  setCart,
  setItemsDetails,
  setItemsDetailsLoading,
  setItemsDetailsLoadingError,
  setShowCartPopover,
} = cartSlice.actions
export default cartSlice.reducer
