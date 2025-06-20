'use client'

import Order from '../../models/Order'
import CheckoutProductsList from './CheckoutProductsList'
import ClientDataForm from './ClientDataForm'
import ShippingMethodForm from './ShippingMethodForm'
import PaymentMethodSelector from './PaymentMethodSelector'
import OrderSummary from './OrderSummary'
import Grid from '@mui/material/Grid2'
import { Button } from '@mui/material'
import Link from 'next/link'
import styles from './Checkout.module.scss'
import CircularLoader from '../CircularLoader'
import { Control, UseFormRegister, FieldErrors } from 'react-hook-form'
import { ClientDataFormValues } from '../../types/OrderTypes'

interface CheckoutClientViewProps {
  orderFailView: boolean
  orderDataInconsistencyView: boolean
  paymentAnnulledView: boolean
  paymentSuccessView: boolean
  processingOrderView: boolean
  noProductsView: boolean
  creatingOrderView: boolean
  order: Order
  formControl: Control<ClientDataFormValues>
  formRegister: UseFormRegister<ClientDataFormValues>
  formErrors: FieldErrors<ClientDataFormValues>
  showParcelLockerSelector: boolean
  handleShippingMethodChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  handleParcelLockerSelect: (parcelLockerCode: string) => void
  handlePaymentMethodChange: (event: any) => void
  handleSendOrderBtnClick: () => Promise<void>
  orderBtnDisabled: boolean
  lastOrderId: string
}

const CheckoutClientView = (props: CheckoutClientViewProps) => {
  return (
    <Grid container spacing={2} className="page-container">
      <Grid size={12}>
        <h1>Finalizacja zamówienia</h1>
      </Grid>

      {props.orderFailView && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper">
            <p>Nie udało się złożyć zamówienia. Spróbuj ponownie później.</p>
          </div>
        </Grid>
      )}

      {props.orderDataInconsistencyView && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper">
            <p>
              Nie udało się złożyć zamówienia - coś nie zgadza się w danych. Prawdopodobnie w
              trakcie składania Twojego zamówienia zmieniły się cena lub dostępność któregoś z
              produktów. Pobraliśmy już ponownie dane o produktach z naszej bazy danych, więc Twój
              koszyk został już zaktualizowany. Możesz do niego przejść i złożyć zamówienie.{' '}
            </p>
          </div>
        </Grid>
      )}

      {props.paymentAnnulledView && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper">
            <p>
              Twoje zamówienie nr <span style={{ fontWeight: '700' }}>{props.lastOrderId}</span>{' '}
              zostało złożone, ale nie jest opłacone.
            </p>
          </div>
        </Grid>
      )}

      {props.paymentSuccessView && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper">
            <p style={{ fontSize: '20px' }}>
              Twoje zamówienie nr <span style={{ fontWeight: '700' }}>{props.lastOrderId}</span>{' '}
              zostało złożone i opłacone!
            </p>
          </div>
        </Grid>
      )}

      {props.processingOrderView && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper" style={{ marginBottom: '40px' }}>
            <CircularLoader message="Przetwarzanie zamówienia..." />
          </div>
        </Grid>
      )}

      {props.noProductsView && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper">
            <p>
              Obecnie w Twoim koszyku nie ma produktów. Aby utworzyć zamówienie dodaj produkty do
              koszyka.
            </p>
            <Link href="/product/all" className="btn">
              Nasza oferta
            </Link>
          </div>
        </Grid>
      )}

      {props.creatingOrderView && (
        <Grid container spacing={10} size={12}>
          <Grid size={{ xs: 12, lg: 6 }}>
            <div className="col-inner-wrapper">
              <div className="client-data-form" style={{ marginBottom: 75 }}>
                <h2 style={{ marginBottom: 50 }}>Dane do wysyłki</h2>
                <ClientDataForm
                  control={props.formControl}
                  register={props.formRegister}
                  errors={props.formErrors}
                />
              </div>

              <div className="client-data" style={{ marginBottom: 75 }}>
                <h2 style={{ marginBottom: 50 }}>Sposób dostawy</h2>
                <ShippingMethodForm
                  handleChange={props.handleShippingMethodChange}
                  handleParcelLockerSelect={props.handleParcelLockerSelect}
                  showParcelLockerSelector={props.showParcelLockerSelector}
                />
              </div>

              <div className="client-data" style={{ marginBottom: 75 }}>
                <h2 style={{ marginBottom: 50 }}>Forma płatności</h2>
                <PaymentMethodSelector handleChange={props.handlePaymentMethodChange} />
              </div>
            </div>
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <div className="col-inner-wrapper">
              <h2 style={{ marginBottom: 50 }}>Podsumowanie zamówienia</h2>
              <div>
                <h3>W Twoim koszyku:</h3>
                <CheckoutProductsList products={props.order?.products ?? []} />
              </div>
              <div>
                <h3>Podsumowanie:</h3>
                <OrderSummary order={props.order} />
              </div>

              <Button
                variant="contained"
                onClick={props.handleSendOrderBtnClick}
                disabled={props.orderBtnDisabled}
                className={styles['order-btn']}
                disableElevation
                size="large"
              >
                Złóż zamówienie
              </Button>
            </div>
          </Grid>
        </Grid>
      )}
    </Grid>
  )
}

export default CheckoutClientView
