import type { CartState, CartItem } from '../types/CartTypes'

export function loadCartItemsFromStorage(): Array<CartItem> {
  try {
    const data = localStorage.getItem('cartItems')
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
} 

export function saveCartItemsToStorage(cartState: CartState) {
  try {
    const items = JSON.stringify(cartState.items) || '[]'
    localStorage.setItem('cartItems', items)
  } catch {}
}
