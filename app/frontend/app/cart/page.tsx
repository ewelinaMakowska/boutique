import ClientProviders from '../components/ClientProviders'
import CartClientPage from '../components/Cart/CartClientPage'

const CartServerPage = () => {
  return (
    <ClientProviders>
      <CartClientPage />
    </ClientProviders>
  )
}

export default CartServerPage