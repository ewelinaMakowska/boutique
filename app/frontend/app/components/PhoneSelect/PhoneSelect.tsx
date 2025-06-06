'use client'

import { TextField, FormLabel } from '@mui/material'
import PhonePrefixSelect from './PhonePrefixSelect'
import styles from './Phone.module.scss'
import { Control, UseFormRegister, FieldErrors } from 'react-hook-form'
import { ClientDataFormValues } from '../../types/OrderTypes'

interface PhoneSelectProps {
  control: Control<ClientDataFormValues>
  register: UseFormRegister<ClientDataFormValues>
  errors: FieldErrors<ClientDataFormValues>
}

const PhoneSelect = ({ register, errors, control }: PhoneSelectProps) => {
  return (
    <div className={styles['phone-wrapper']}>
      <FormLabel component="legend" className={styles['phone-legend']}>
        Numer telefonu
      </FormLabel>
      <div className={styles['phone-inner-wrapper']}>
        <PhonePrefixSelect control={control} errors={errors} />
        <TextField
          label="Telefon"
          fullWidth
          margin="dense"
          {...register('clientPhoneNumber')}
          error={!!errors.clientPhoneNumber}
          helperText={errors.clientPhoneNumber?.message}
          inputProps={{ maxLength: 9 }}
        />
      </div>
    </div>
  )
}

export default PhoneSelect
