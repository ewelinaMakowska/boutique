'use client'

import styles from './Checkout.module.scss'
import { Radio, RadioGroup, FormControlLabel, FormControl } from '@mui/material'
import Grid from '@mui/material/Grid2'
import { shippingOptions } from '../../models/Order'

interface ShippingMethodFormProps {
  handleChange: (event) => void
}

const ShippingMethodForm = ({ handleChange }: ShippingMethodFormProps) => {

  return (
    <Grid container size={12}>
      <Grid container size={12}>
        <FormControl>
          <RadioGroup 
            onChange={handleChange}
          >
            {
              shippingOptions.map(opt => (
                <FormControlLabel 
                  key={(opt.value)}
                  value={opt.value} 
                  control={<Radio />} 
                  label={`${opt.text}, cena: ${opt.price}`} 
                />
              ))
            }
          </RadioGroup>
        </FormControl>
      </Grid>
    </Grid>
  )
}

export default ShippingMethodForm
