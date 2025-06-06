'use client'

import styles from './Checkout.module.scss'
import { useState } from 'react'
import { Radio, RadioGroup, FormControlLabel, FormControl } from '@mui/material'
import Grid from '@mui/material/Grid2'
import { shippingOptions } from '../../types/OrderTypes'
import ParcelLockerSelector from './ParcelLockerSelector'
import MoneyDisplay from '../MoneyDisplay'

interface ShippingMethodFormProps {
  handleChange: (event) => void
  handleParcelLockerSelect: (point: string) => void
  showParcelLockerSelector: boolean
}

const ShippingMethodForm = ({
  handleChange,
  handleParcelLockerSelect,
  showParcelLockerSelector,
}: ShippingMethodFormProps) => {
  return (
    <Grid container size={12}>
      <Grid container size={12}>
        <FormControl>
          <RadioGroup onChange={handleChange}>
            {shippingOptions.map((opt) => (
              <FormControlLabel
                key={opt.value}
                value={opt.value}
                control={<Radio />}
                label={
                  <span>
                    {opt.text}, cena: <MoneyDisplay amount={opt.price} />
                  </span>
                }
              />
            ))}
          </RadioGroup>
        </FormControl>
      </Grid>

      {showParcelLockerSelector && (
        <Grid container size={12}>
          <ParcelLockerSelector handleParcelLockerSelect={handleParcelLockerSelect} />
        </Grid>
      )}
    </Grid>
  )
}

export default ShippingMethodForm
