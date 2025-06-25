'use client'

import ClientProviders from '../contexts/ClientProviders'
import CheckoutClientContainer from '../components/Checkout/CheckoutClientContainer'

const CheckoutPage = () => {
  return (
    <ClientProviders>
      <CheckoutClientContainer />
    </ClientProviders>
  )
}

export default CheckoutPage
