'use client'

import styles from './Checkout.module.scss'
import { useState } from 'react'
import { Radio, RadioGroup, FormControlLabel, FormControl } from '@mui/material'
import Grid from '@mui/material/Grid2'
import { paymentOptions } from '../../types/OrderTypes'

interface PaymentMethodSelectorProps {
  handleChange: (event) => void
}

const PaymentMethodSelector = ({
  handleChange,
}: PaymentMethodSelectorProps) => {
  return (
    <Grid container size={12}>
      <Grid container size={12}>
        <FormControl>
          <RadioGroup 
            onChange={handleChange}
          >
            {paymentOptions.map((opt) => (
              <FormControlLabel
                key={opt.value}
                value={opt.value}
                control={<Radio />}
                label={opt.text}
              />
            ))}
          </RadioGroup>
        </FormControl>
      </Grid>
    </Grid>
  )
}

export default PaymentMethodSelector
