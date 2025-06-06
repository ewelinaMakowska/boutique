'use client'

import { TextField } from '@mui/material'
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
    <div className={styles['phone-wrapper']}>
      <PhonePrefixSelect handleChange={handlePhonePrefixChange}/>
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
  )
}

export default PhoneSelect
