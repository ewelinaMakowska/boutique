'use client'

import { TextField, FormLabel } from '@mui/material'
import PhonePrefixSelect from './PhonePrefixSelect'
import styles from './Phone.module.scss'

interface PhoneSelectProps {
  register: any,
  errors: any
}

const PhoneSelect = ({ register, errors } : PhoneSelectProps) => {
  const handlePhonePrefixChange = (event) => {
    console.log(handlePhonePrefixChange, event)
  }

  return (
    <div >
      <FormLabel component="legend" className={styles['phone-legend']}>
        Numer telefonu
      </FormLabel>
      <div className={styles['phone-inner-wrapper']}>
        <PhonePrefixSelect 
          register={register}
        />
        <TextField
          label="Telefon"
          fullWidth
          margin="dense"
          {...register('clientPhone')}
          error={!!errors.clientPhone}
          helperText={errors.clientPhone?.message}
          inputProps={{ maxLength: 9 }}
        />
      </div>
    </div>
  )
}

export default PhoneSelect
