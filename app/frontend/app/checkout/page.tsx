'use server'

import ClientProviders from '../components/ClientProviders'
import CheckoutClientPage from '../components/Checkout/CheckoutClientPage'

const CheckoutPage = () => {
  return (
    <ClientProviders>
      <CheckoutClientPage />
    </ClientProviders>
  )
}

export default CheckoutPage
