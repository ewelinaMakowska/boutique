'use client'

import styles from './Checkout.module.scss'
import Grid from '@mui/material/Grid2'
import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '../../store/store'
import { CartState } from '../../types/CartTypes'
import { useSyncCartProductDetails } from '../../hooks/useSyncCartProductDetails'
import Cart from '../../models/Cart'
import CircularLoader from '../CircularLoader'
import Link from 'next/link'
import Order from '../../models/Order'
import CheckoutProductsList from './CheckoutProductsList'
import ClientDataForm from './ClientDataForm'

interface CheckoutClientPageProps {
}

const CheckoutClientPage = ({
}: CheckoutClientPageProps) => {
  const cartState: CartState = useSelector((state: RootState) => state.cart)
  const hasProducts = cartState.itemsDetails.length > 0
  const order = hasProducts ? new Order(cartState.itemsDetails) : null
  const displayPage = order !== null

  console.log('order', order)

  return (
    <Grid container spacing={2} className="page-container">
      <Grid size={12}>
        <h1>Finalizacja zamówienia</h1>
      </Grid>

      { !displayPage && (
          <Grid size={{ xs: 12 }}>
            <div className='centered-things-wrapper'>
              <p>Aby utworzyć zamówienie dodaj produkty do koszyka.</p>
              <Link href="/product/all" className="btn">Nasza oferta</Link>
            </div>
          </Grid>
        )
      }

   {/*    {cartLoading && (
        <Grid size={{ xs: 12 }}>
          <div className={styles['info-wrapper']}>
            <CircularLoader message="Ładowanie koszyka..." />
          </div>
        </Grid>
      )}

      {displayError && (
        <Grid size={{ xs: 12 }}>
          <div className={styles['info-wrapper']}>
            Nie udało się załadować koszyka. Spróbuj odświezyć stronę.
          </div>
        </Grid>
      )} */}

      { displayPage && (
        <Grid container spacing={2} size={12}>
          <Grid size={{ xs: 12, lg: 6 }}>
            <div className="col-inner-wrapper">
              <div className={styles['client-data']}>
                <h2 style={{ marginBottom: '50px' }}>Dane do wysyłki</h2>
                <ClientDataForm />
              </div>

              <div className={styles['client-data']}>
                <h2 style={{ marginBottom: '50px' }}>Sposób dostawy</h2>
                do wyboru paczkomat lub kuriers
              </div>

              <div className={styles['client-data']}>
                <h2 style={{ marginBottom: '50px' }}>Forma płatności</h2>
                stripe
              </div>
          
            </div>
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <div className="col-inner-wrapper">
              <h2 style={{ marginBottom: '50px' }}>Podsumowanie zamówienia</h2>
              <div>
                <h3>W Twoim koszyku:</h3>
                <CheckoutProductsList products={order.products} />
              </div>
              suma częściowa
              koszt wysyłki
              suma
              przycisk
            </div>
          </Grid>
        </Grid>
      )}
    </Grid>
  )
}

export default CheckoutClientPage
