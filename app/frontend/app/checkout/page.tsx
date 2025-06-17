'use server'

import ClientProviders from '../components/ClientProviders'
import CheckoutClientContainer from '../components/Checkout/CheckoutClientContainer'

const CheckoutPage = () => {
  return (
    <ClientProviders>
      <CheckoutClientContainer />
    </ClientProviders>
  )
}

export default CheckoutPage
