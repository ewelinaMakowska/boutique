export function loadCartFromStorage() {
  try {
    const data = localStorage.getItem('cart')
    return data ? JSON.parse(data) : undefined
  } catch (error) {
    console.log(error)
    return undefined
  }
}

export function saveCartToStorage(cartState: any) {
  try {
    localStorage.setItem('cart', JSON.stringify(cartState))
  } catch {}
}
