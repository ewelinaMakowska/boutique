import type { CartState } from './cartSlice'

export function loadCartFromStorage(): CartState | null {
  try {
    const data = localStorage.getItem('cart')
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

export function saveCartToStorage(cartState: CartState) {
  try {
    localStorage.setItem('cart', JSON.stringify(cartState.items))
  } catch {}
}
