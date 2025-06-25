
import { Suspense } from 'react'
import CheckoutClientContainer from '../components/Checkout/CheckoutClientContainer'
import ClientProviders from '../contexts/ClientProviders'
import CircularLoader from '../components/CircularLoader'

const CheckoutPage = () => {
  return (
    <Suspense fallback={<CircularLoader message="Ładowanie strony..."/>}>
      <ClientProviders>
        <CheckoutClientContainer />
      </ClientProviders>
    </Suspense>
  )
}

export default CheckoutPage
