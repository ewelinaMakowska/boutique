'use client'

import Grid from '@mui/material/Grid2'
import styles from './Cart.module.scss'
import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../../store/store'
import { fetchProductsDetails, CartState } from '../../store/cartSlice'
import FullProductDetailsList from "./FullProductDetailsList"
import Cart from '../../models/Cart'
import CartSummaryTable from './CartSummaryTable'
import Link from 'next/link'

const CartClientPage = () => {
  const cartState: CartState = useSelector((state: RootState) => state.cart)
  const dispatch = useDispatch<AppDispatch>()

  const [cart, setCart] = useState(new Cart(cartState))

  useEffect(() => {
    if (cartState.items?.length) dispatch(fetchProductsDetails())
    setCart(new Cart(cartState))
  }, [cartState.items])


  return (
    <Grid 
      container 
      spacing={2} 
      className='page-container'
    >
      <Grid size={12}>
        <h1>Koszyk</h1>
      </Grid>

      {(cart.productsRaw.length > 0) 
      ? (<Grid 
        container 
        spacing={2} 
        size={12}
      >
        <Grid 
          size={{ xs: 12, lg: 6 }}
        >
          <div className="col-inner-wrapper">
            <h2>Produkty</h2>
            <FullProductDetailsList 
              products={cart.productsDetails}
            />
          </div>
        </Grid>

        <Grid 
          size={{ xs: 12, lg: 6 }}
        >
          <div className="col-inner-wrapper">
            <h2>Podsumowanie</h2>
            <CartSummaryTable 
              estimatedCostOfDelivery={cart.estimatedCostOfDelivery}
              partialSum={cart.partialSum}
              totalSum={cart.totalSum}
            />

            <Link 
              href='/checkout'
              className={styles['go-to-checkout-btn']}
            >
              Przejdź do kasy
            </Link>
          </div>
        </Grid>
      </Grid>)
      : (
        <Grid 
          size={{ xs: 12 }}
        >
          <div className={styles['info-wrapper']}>
            W Twoim koszyku nie ma jeszcze produktów
          </div>
        </Grid>
      )}
    </Grid>
  )
}

export default CartClientPage