'use client'

import { FormControl, InputLabel, Select, MenuItem } from '@mui/material'
import { getCountries, getCountryCallingCode } from 'libphonenumber-js'
import pl from 'i18n-iso-countries/langs/pl.json'
import countries from 'i18n-iso-countries'
import styles from './Phone.module.scss'
import { Controller } from 'react-hook-form'

interface PhonePrefixSelectProps {
  errors: any
  control: any
}

const PhonePrefixSelect = ({ errors, control }: PhonePrefixSelectProps) => {
  countries.registerLocale(pl)

  const prefixList = getCountries().map((countryCode) => ({
    countryCode,
    countryName: countries.getName(countryCode, 'pl') || countryCode,
    callingCode: `+${getCountryCallingCode(countryCode)}`,
  }))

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
                  width: '330px',
                },
              },
            }}
          >
            {prefixList.map((p) => (
              <MenuItem value={p.callingCode} key={p.countryCode}>
                {p.callingCode} - {p.countryName}
              </MenuItem>
            ))}
          </Select>
        )}
      />
    </FormControl>
  )
}

export default PhonePrefixSelect
