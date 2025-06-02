'use client'

import ClientProviders from '../components/ClientProviders'
import dynamic from 'next/dynamic'

const CartClientPage = dynamic(() => import('../components/Cart/CartClientPage'), {
  ssr: false,
})

const CartServerPage = () => {
  return (
    <ClientProviders>
      <CartClientPage />
    </ClientProviders>
  )
}

export default CartServerPage
