import type { CartState } from './cartSlice'

export function loadCartItemsFromStorage(): Array<any> | null {
  try {
    const data = localStorage.getItem('cartItems')
    return data ? JSON.parse(data) : []
  } catch {
    return null
  }
}

export function saveCartItemsToStorage(cartState: CartState) {
  try {
    const items = JSON.stringify(cartState.items) || '[]'
    localStorage.setItem('cartItems', items)
  } catch {}
}
