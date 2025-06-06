'use client'

import { FormControl, InputLabel, Select, MenuItem } from '@mui/material'
import styles from './CountrySelect.module.scss'
import { Controller } from 'react-hook-form'
import { Control, FieldErrors } from 'react-hook-form'
import { ClientDataFormValues } from '../../types/OrderTypes'
import countries, { getCountryName } from '../../utils/countries'

interface CountrySelectProps {
  control: Control<ClientDataFormValues>
  errors: FieldErrors<ClientDataFormValues>
}

const CountrySelect = ({ errors, control }: CountrySelectProps) => {
  const onStart = 'PL'
  const list = countries(onStart)

  return (
    <FormControl
      className={styles['country-wrapper']}
      margin="dense"
      error={!!errors.clientPhonePrefix}
    >
      <InputLabel id="country-label">Kraj</InputLabel>
      <Controller
        name="clientCountryCode"
        control={control}
        defaultValue="PL"
        rules={{ required: 'Wybierz kraj' }}
        render={({ field }) => (
          <Select
            labelId="country-label"
            label="Kraj"
            {...field}

            renderValue={(value) => getCountryName(value)}
          >
            {list.map((p) => (
              <MenuItem
                value={p.code}
                key={p.code}
                className={p.code === onStart ? 'menu-item-with-separator' : ''}
              >
                <span className="shorten-text">
                  {p.name}
                </span>
              </MenuItem>
            ))}
          </Select>
        )}
      />
    </FormControl>
  )
}

export default CountrySelect
