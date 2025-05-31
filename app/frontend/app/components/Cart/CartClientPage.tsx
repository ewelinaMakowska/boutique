'use client'

import Grid from '@mui/material/Grid2'
import styles from './Cart.module.scss'
import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../../store/store'
import { fetchProductsDetails, setItemsDetails } from '../../store/cartSlice'
import { CartState } from '../../types/CartTypes'
import FullProductDetailsList from "./FullProductDetailsList"
import Cart from '../../models/Cart'
import CartSummaryTable from './CartSummaryTable'
import CircularLoader from '../CircularLoader'
import Link from 'next/link'

const CartClientPage = () => {
  const cartState: CartState = useSelector((state: RootState) => state.cart)
  const dispatch = useDispatch<AppDispatch>()
  const [cart, setCart] = useState(new Cart(cartState))

  const cartLoading = cartState.itemsDetailsLoading
  const displayError = !cartLoading && (cartState.itemsDetailsLoadingError || cart.dataInconsistency)
  const displayPage = !cartLoading && (cart.productsRaw.length > 0)
  const displayNoProducts = !displayError && !cartLoading && (cart.productsRaw.length === 0)

  useEffect(() => {
    cartState.items?.length 
      ? dispatch(fetchProductsDetails()) 
      : dispatch(setItemsDetails([]))
  }, [cartState.items])

  useEffect(() => {
    setCart(new Cart(cartState))
  }, [cartState])

  console.log('details', cartState.itemsDetails)

  return (
    <Grid 
      container 
      spacing={2} 
      className='page-container'
    >
      <Grid size={12}>
        <h1>Koszyk</h1>
      </Grid>

      { cartLoading && 
        <Grid 
          size={{ xs: 12 }}
        >
          <div className={styles['info-wrapper']}>
            <CircularLoader message='Ładowanie koszyka...' />
          </div>
        </Grid>
        }
    { displayError && (
        <Grid 
          size={{ xs: 12 }}
        >
          <div className={styles['info-wrapper']}>
            Nie udało się załadować koszyka. Spróbuj odświezyć stronę.
          </div>
        </Grid>
      )}

      {displayPage && <Grid 
        container 
        spacing={2} 
        size={12}
        >
          <Grid 
            size={{ xs: 12, lg: 6 }}
          >
            <div className="col-inner-wrapper">
              <h2 style={{ marginBottom: '50px' }}>Produkty</h2>
              <FullProductDetailsList 
                products={cart.productsDetails}
              />
            </div>
          </Grid>

          <Grid 
            size={{ xs: 12, lg: 6 }}
          >
            <div className="col-inner-wrapper">
              <h2 style={{ marginBottom: '50px' }}>Podsumowanie</h2>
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
      </Grid>}
      
        {displayNoProducts && 
          <Grid 
            size={{ xs: 12 }}
          >
            <div className={styles['info-wrapper']}>
              W Twoim koszyku nie ma jeszcze produktów
            </div>
          </Grid>
        }
      </Grid>
    )
  }

export default CartClientPage