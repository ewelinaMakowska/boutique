'use client'

import { FormControl, InputLabel, Select, MenuItem } from '@mui/material'
import { getCountries, getCountryCallingCode } from 'libphonenumber-js'
import countries from 'i18n-iso-countries'
import styles from './Phone.module.scss'

interface PhonePrefixSelectProps {
  register: any
}

const PhonePrefixSelect = ({ register } : PhonePrefixSelectProps) => {
  const prefixList = getCountries().map((countryCode) => ({
    countryCode,
    countryName: countries.getName(countryCode, 'pl'),
    callingCode: `+${getCountryCallingCode(countryCode)}`,
  }))

  return (
    <FormControl className={styles['phone-prefix-wrapper']} margin="dense">
      <InputLabel id="prefix-label">Prefix</InputLabel>
      <Select
        labelId="prefix-label"
        label="Prefix"
        {...register('clientPhonePrefix')}
      >
        {
          prefixList.map(p => (
            <MenuItem 
              value={p.callingCode}
              key={p.countryCode}
            >
              {p.callingCode} - {p.countryName}
            </MenuItem>
          ))
        }
      </Select>
    </FormControl>
  )
}

export default PhonePrefixSelect
