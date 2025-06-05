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
import ShippingMethodForm from './ShippingMethodForm'
import { useForm, useWatch } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { ClientDataFormValues } from '../../types/OrderTypes'

interface CheckoutClientPageProps {}

const CheckoutClientPage = ({}: CheckoutClientPageProps) => {
  const cartState: CartState = useSelector((state: RootState) => state.cart)
  const hasProducts = cartState.itemsDetails.length > 0
  const [order, setOrder] = useState(hasProducts ? new Order(cartState.itemsDetails) : null)
  const displayPage = order !== null

  useEffect(() => {
    if (hasProducts) setOrder(new Order(cartState.itemsDetails))
  }, [hasProducts])

  console.log('order', order)

  const schema = yup.object({
    clientFullName: yup.string().required('Podaj imię i nazwisko'),
    clientEmail: yup.string().email('Niepoprawny e-mail').required('Podaj e-mail'),
    clientPhone: yup
      .string()
      .required('Podaj numer telefonu')
      .matches(/^[0-9]{9}$/, 'Podaj 9-cyfrowy numer telefonu bez spacji'),
    clientStreetAndNumber: yup.string().required('Podaj ulicę i numer domu/mieszkania'),
    clientPostalCode: yup
      .string()
      .required('Podaj kod pocztowy')
      .matches(/^\d{2}-\d{3}$/, 'Format kodu: 12-345'),
    clientCity: yup.string().required('Podaj miasto'),
    clientCountry: yup.string().required('Podaj kraj'),
    clientComments: yup.string(),
  })

  const {
    register,
    formState: { errors },
    watch,
    control
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      clientFullName: '',
      clientEmail: '',
      clientPhone: '',
      clientStreetAndNumber: '',
      clientPostalCode: '',
      clientCity: '',
      clientCountry: '',
      clientComments: '',
    },
  })

  const formClientData : Partial<ClientDataFormValues> = useWatch({ control })
  if (order) for (const k of Object.keys(formClientData)) {
    order[k] = formClientData[k]
  }

  const handleShippingMethodChange = (event) => {
    setOrder(prev => { 
      if (!prev) return prev
      return {
        ...prev, 
        shippingMethod: event.target.value
      }
    })
  }

  const handleParcelLockerSelect = (point) => {
    console.log('point', point, typeof point)
  }
  const [showParcelLockerSelector, setShowParcelLockerSelector] = useState(order?.shippingMethod === 'inPostParcelLocker')

  useEffect(() => {
    console.log('shipping method watcher')
    order?.shippingMethod === 'inPostParcelLocker' 
      ? setShowParcelLockerSelector(true)
      : setShowParcelLockerSelector(false)
  }, [order, order?.shippingMethod])

  console.log('Order', order)

  return (
    <Grid container spacing={2} className="page-container">
      <Grid size={12}>
        <h1>Finalizacja zamówienia</h1>
      </Grid>

      {!displayPage && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper">
            <p>Aby utworzyć zamówienie dodaj produkty do koszyka.</p>
            <Link href="/product/all" className="btn">
              Nasza oferta
            </Link>
          </div>
        </Grid>
      )}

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

      {displayPage && (
        <Grid container spacing={10} size={12}>
          <Grid size={{ xs: 12, lg: 6 }}>
            <div className="col-inner-wrapper">
              <div className={styles['client-data-form']}>
                <h2 style={{ marginBottom: '50px' }}>Dane do wysyłki</h2>
                <ClientDataForm 
                  control={null}
                  register={register}
                  errors={errors}
                />
              </div>

              <div className={styles['client-data']}>
                <h2 style={{ marginBottom: '50px' }}>Sposób dostawy</h2>
                <ShippingMethodForm 
                  handleChange={handleShippingMethodChange}
                  handleParcelLockerSelect={handleParcelLockerSelect}
                  showParcelLockerSelector={showParcelLockerSelector}
                />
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
              suma częściowa koszt wysyłki suma przycisk
            </div>
          </Grid>
        </Grid>
      )}
    </Grid>
  )
}

export default CheckoutClientPage
