'use client'

import styles from './Checkout.module.scss'
import { useState } from 'react'
import { Radio, RadioGroup, FormControlLabel, FormControl } from '@mui/material'
import Grid from '@mui/material/Grid2'
import { shippingOptions } from '../../types/OrderTypes'
import ParcelLockerSelector from './ParcelLockerSelector'
import MoneyDisplay from '../MoneyDisplay'

interface PaymentMethodSelectorProps {
  handleChange: (event) => void
}

const PaymentMethodSelector = ({
  handleChange,
}: PaymentMethodSelectorProps) => {
  return (
    <Grid container size={12}>
      <Grid container size={12}>
        wybierz metodę płatności
      </Grid>
    </Grid>
  )
}

export default PaymentMethodSelector
