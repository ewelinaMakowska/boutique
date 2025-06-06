'use client'

import { FormControl, InputLabel, Select, MenuItem } from '@mui/material'
import styles from './Phone.module.scss'
import { Controller } from 'react-hook-form'
import phonePrefixes from '../../utils/phonePrefixes'
import { Control, FieldErrors } from 'react-hook-form'
import { ClientDataFormValues } from '../../types/OrderTypes'

interface PhonePrefixSelectProps {
  control: Control<ClientDataFormValues>
  errors: FieldErrors<ClientDataFormValues>
}

const PhonePrefixSelect = ({ errors, control }: PhonePrefixSelectProps) => {
  const onStart = 'PL'
  const list = phonePrefixes(onStart)

  return (
    <FormControl
      className={styles['phone-prefix-wrapper']}
      margin="dense"
      error={!!errors.clientPhonePrefix}
    >
      <InputLabel id="prefix-label">Prefix</InputLabel>
      <Controller
        name="clientPhonePrefix"
        control={control}
        defaultValue=""
        rules={{ required: 'Wybierz prefix' }}
        render={({ field }) => (
          <Select
            labelId="prefix-label"
            label="Prefix"
            {...field}
            renderValue={(value) => value}
            MenuProps={{
              PaperProps: {
                style: {
                  width: '300px',
                },
              },
            }}
          >
            {list.map((p) => (
              <MenuItem
                value={p.callingCode}
                key={p.countryCode}
                className={p.countryCode === onStart ? 'menu-item-with-separator' : ''}
              >
                <span className="shorten-text">
                  {p.callingCode} - {p.countryName}
                </span>
              </MenuItem>
            ))}
          </Select>
        )}
      />
    </FormControl>
  )
}

export default PhonePrefixSelect
