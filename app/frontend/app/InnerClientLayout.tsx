
'use client'

import useCartLocalStorageSync from './store/useCartLocalStorageSync'

export default function InnerLayout ({ children }) {
  useCartLocalStorageSync()
  
  return (
    <>
      { children }
    </>
  )
}
