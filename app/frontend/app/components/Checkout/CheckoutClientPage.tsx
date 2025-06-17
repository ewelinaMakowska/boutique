'use client'

import { useState, useEffect, useMemo } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'
import type { RootState } from '../../store/store'
import { CartState } from '../../types/CartTypes'
import Order from '../../models/Order'
import CheckoutProductsList from './CheckoutProductsList'
import ClientDataForm from './ClientDataForm'
import ShippingMethodForm from './ShippingMethodForm'
import PaymentMethodSelector from './PaymentMethodSelector'
import OrderSummary from './OrderSummary'
import { useForm, useWatch } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { ClientDataFormValues, RawOrder, NewOrderEndpointResponse } from '../../types/OrderTypes'
import Grid from '@mui/material/Grid2'
import { Button } from '@mui/material'
import Link from 'next/link'
import { prefixes } from '../../utils/phonePrefixes'
import styles from './Checkout.module.scss'
import { loadStripe } from '@stripe/stripe-js'
import ReqSender from '../../api/reqSender'
import CircularLoader from '../CircularLoader'

const CheckoutClientPage = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const paymentSuccessParam = searchParams.get('payment_success')
  const paymentAnnulledParam = searchParams.get('payment_annulled')
  const orderDataInconsistencyParam = searchParams.get('order_data_inconsistency')
  const orderFailParam = searchParams.get('order_fail')

  const cartState: CartState = useSelector((state: RootState) => state.cart)
  const [rawOrder, setRawOrder] = useState<RawOrder | null>(null)

  const order = useMemo(() => {
    if (rawOrder) return new Order(cartState.itemsDetails, rawOrder)
    console.log('cartState.itemsDetails', cartState.itemsDetails)
    if (cartState.itemsDetails.length > 0) return new Order(cartState.itemsDetails)
    console.log('new order', new Order(cartState.itemsDetails))
    return null
  }, [rawOrder, cartState.itemsDetails])

  const schema = yup.object({
    clientFullName: yup
      .string()
      .required('Podaj imię i nazwisko')
      .matches(/^[\p{L}\s'-]+$/u, 'Nieprawidłowa wartość'),
    clientEmail: yup.string().email('Niepoprawny e-mail').required('Podaj e-mail'),
    clientPhonePrefix: yup.string().when([], {
      is: (_, order) => order?.hasParcelLockerShipping === true,
      then: (schema) =>
        schema
          .required('Wymagany prefix kraju')
          .oneOf(prefixes, 'Wybierz poprawny prefix telefonu'),
      otherwise: (schema) => schema.notRequired(),
    }),
    clientPhoneNumber: yup.string().when([], {
      is: (_, order) => order?.hasParcelLockerShipping === true,
      then: (schema) =>
        schema
          .required('Podaj numer telefonu')
          .matches(/^[0-9]{9}$/, 'Podaj 9-cyfrowy numer telefonu bez spacji'),
      otherwise: (schema) => schema.notRequired(),
    }),
    clientStreetAndNumber: yup.string().when([], {
      is: (_, order) => order?.hasShippingByCourier === true,
      then: (schema) =>
        schema
          .required('Podaj ulicę i numer domu/mieszkania')
          .matches(/^[\p{L}0-9\s\/\-,]+$/u, 'Nieprawidłowa wartość'),
      otherwise: (schema) => schema.notRequired(),
    }),
    clientPostalCode: yup.string().when([], {
      is: (_, order) => order?.hasShippingByCourier === true,
      then: (schema) =>
        schema.required('Podaj kod pocztowy').matches(/^\d{2}-\d{3}$/, 'Format kodu: np. 12-345'),
      otherwise: (schema) => schema.notRequired(),
    }),
    clientCity: yup.string().when([], {
      is: (_, order) => order?.hasShippingByCourier === true,
      then: (schema) =>
        schema.required('Podaj miasto').matches(/^[\p{L}\s-]+$/u, 'Nieprawidłowa wartość'),
      otherwise: (schema) => schema.notRequired(),
    }),
    clientCountryCode: yup
      .string()
      .required('Podaj kraj')
      .matches(/^[\p{L}\s]+$/u, 'Nieprawidłowa wartość'),
    clientComments: yup.string().notRequired().max(500, 'Za długa wartość'),
  })

  const {
    register,
    formState: { errors },
    control,
  } = useForm<ClientDataFormValues>({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      clientPhonePrefix: '+48',
      clientCountryCode: 'PL',
    },
  })

  const formClientData = useWatch({ control })

  console.log('errors', errors)
  const isFormOk = Object.keys(errors).length === 0

  useEffect(() => {
    if (!rawOrder) return
    setRawOrder((prev) => ({
      ...prev!,
      ...formClientData,
    }))
  }, [formClientData])

  const handleShippingMethodChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!rawOrder) return

    const val = event.target.value as any
    setRawOrder((prev) => ({
      ...prev!,
      shippingMethod: val,
    }))
  }

  const [showParcelLockerSelector, setShowParcelLockerSelector] = useState(false)

  const isOrderReady = (order: Order): boolean => {
    console.log('isOrderReady', isFormOk, order?.hasBasicData, order?.isDeliveryDataOk)
    return isFormOk && order?.hasBasicData && order?.isDeliveryDataOk
  }

  useEffect(() => {
    setShowParcelLockerSelector(order?.shippingMethod === 'inPostParcelLocker')
  }, [order?.shippingMethod])

  const handleParcelLockerSelect = (parcelLockerCode: string) => {
    if (!rawOrder) return
    setRawOrder((prev) => ({
      ...prev!,
      parcelLocker: parcelLockerCode,
    }))
  }

  const [sendingOrder, setSendingOrder] = useState(false)
  const displayPage = !sendingOrder && (order?.hasProducts)

  const [orderBtnDisabled, setOrderBtnDisabled] = useState(sendingOrder || !isOrderReady(order))
  const sendOrder = async () : Promise<NewOrderEndpointResponse | null>  => {
    setSendingOrder(true)
    console.log('send order', rawOrder)
    const data = Order.sendable(rawOrder, order.totalCost)
    try {
      const resp = await ReqSender.sendPostClient('orders/new', data)
      setSendingOrder(false)
      return resp
    } catch (error) {
      console.error('Błąd składania zamówienia:', error, error.details)
      setSendingOrder(false)
      return null
    }
  }

  console.log('Order', order)

  const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY)

  const handlePaymentMethodChange = (event) => {
    console.log('handlePaymentMethodChange', event.target.value)
    setRawOrder((prev) => ({
      ...prev!,
      paymentMethod: event.target.value,
    }))
  }

  useEffect(() => {
    if (!rawOrder && cartState.itemsDetails.length > 0) {
      const initialRawOrder: RawOrder = {
        status: 'new',
        paymentMethod: '',
        shippingMethod: '',
        parcelLocker: null,
        clientFullName: '',
        clientStreetAndNumber: '',
        clientPostalCode: '',
        clientCity: '',
        clientCountryCode: 'PL',
        clientPhonePrefix: '+48',
        clientPhoneNumber: '',
        clientEmail: '',
        clientComments: '',
        products: order?.products.map((p) => ({
          productId: p.productId,
          modelId: p.modelId,
          modelName: p.modelName,
          price: p.price,
          totalPrice: p.totalPrice,
          quantity: p.quantity,
          size: p.size,
          color: p.color,
          imageUrl: p.imageUrl,
        })) ?? [],
      }
      setRawOrder(initialRawOrder)
    }
    setOrderBtnDisabled(!isOrderReady(order))
  }, [rawOrder, cartState.itemsDetails, isFormOk])

  const [lastOrderId, setlastOrderId] = useState(null)
  useEffect(() => {
    if (paymentSuccessParam || paymentAnnulledParam) {
      const orderId = localStorage.getItem('lastOrderId')
      setlastOrderId(orderId)
      localStorage.removeItem('lastOrderId')
    }
  }, [paymentSuccessParam, paymentAnnulledParam])

  const handleSendOrderBtnCLick = async () => {
    const createOrderResp: NewOrderEndpointResponse | null  = await sendOrder()
    const fail = (createOrderResp === null) || [500, 400, 409].includes(createOrderResp?.code)
    const dataInconsistency = createOrderResp?.code === 409

    if (fail) {
      console.log('fail')
      const params = new URLSearchParams('')
      params.set('order_fail', 'true')
      router.push(`?${params.toString()}`, { scroll: false })
    } else if (dataInconsistency) {
      console.log('data inconsistency')
      //todo: fetch cart details
      const params = new URLSearchParams('')
      params.set('order_data_inconsistency', 'true')
      router.push(`?${params.toString()}`, { scroll: false })
    } else {
      localStorage.setItem('lastOrderId', createOrderResp?.details?.order?.id)
      window.location.href = createOrderResp?.details?.paymentUrl
      //todo: clean cart
    }
  }

  return (
    <Grid container spacing={2} className="page-container">
      <Grid size={12}>
        <h1>Finalizacja zamówienia</h1>
      </Grid>

      {orderFailParam && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper">
            <p>Nie udało się złożyć zamówienia</p>
          </div>
        </Grid>
      )}

      {orderDataInconsistencyParam && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper">
            <p>Nie udało się złożyć zamówienia - coś nie zgadza się w danych. Prawdopodobnie w trakcie składania Twojego zamówienia zmieniły się ceny produktów lub któryś z produktów się wyprzedał. Pobraliśmy już ponownie dane produktów z naszej bazy danych - możesz ponownie przejść do koszyka i spróbować złożyć zamówienie. </p>
          </div>
        </Grid>
      )}

      {paymentAnnulledParam && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper">
            <p>Twoje zamówienie nr <span style={{ fontWeight: '700' }}>{lastOrderId}</span> zostało złożone, ale nie udało się go opłacić.</p>
          </div>
        </Grid>
      )}

      {paymentSuccessParam && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper">
            <p>Twoje zamówienie nr <span style={{ fontWeight: '700' }}>{lastOrderId}</span> zostało złożone i opłacone!</p>
          </div>
        </Grid>
      )}

      {(!paymentSuccessParam && sendingOrder) && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper">
            <CircularLoader message="Przetwarzanie zamówienia..."/>
          </div>
        </Grid>
      )}

      {(!displayPage && !paymentSuccessParam && !sendingOrder) && (
        <Grid size={{ xs: 12 }}>
          <div className="centered-things-wrapper">
            <p>Aby utworzyć zamówienie dodaj produkty do koszyka.</p>
            <Link href="/product/all" className="btn">
              Nasza oferta
            </Link>
          </div>
        </Grid>
      )}

      {(displayPage && !paymentSuccessParam) && (
        <Grid container spacing={10} size={12}>
          <Grid size={{ xs: 12, lg: 6 }}>
            <div className="col-inner-wrapper">
              <div className="client-data-form">
                <h2 style={{ marginBottom: 50 }}>Dane do wysyłki</h2>
                <ClientDataForm control={control} register={register} errors={errors} />
              </div>

              <div className="client-data">
                <h2 style={{ marginBottom: 50 }}>Sposób dostawy</h2>
                <ShippingMethodForm
                  handleChange={handleShippingMethodChange}
                  handleParcelLockerSelect={handleParcelLockerSelect}
                  showParcelLockerSelector={showParcelLockerSelector}
                />
              </div>

              <div className="client-data">
                <h2 style={{ marginBottom: 50 }}>Forma płatności</h2>
                <PaymentMethodSelector handleChange={handlePaymentMethodChange} />
              </div>
            </div>
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <div className="col-inner-wrapper">
              <h2 style={{ marginBottom: 50 }}>Podsumowanie zamówienia</h2>
              <div>
                <h3>W Twoim koszyku:</h3>
                <CheckoutProductsList products={order?.products ?? []} />
              </div>
              <div>
                <h3>Podsumowanie:</h3>
                <OrderSummary order={order} />
              </div>

              <Button
                variant="contained"
                onClick={handleSendOrderBtnCLick}
                disabled={orderBtnDisabled}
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

export default CheckoutClientPage
