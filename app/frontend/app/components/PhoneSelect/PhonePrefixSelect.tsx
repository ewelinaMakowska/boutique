'use client'

import { useEffect } from 'react'
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material'
import { getCountries, getCountryCallingCode } from 'libphonenumber-js'
import styles from './Phone.module.scss'

interface PhonePrefixSelectProps {
  handleChange: any
}

const PhonePrefixSelect = ({ handleChange } : PhonePrefixSelectProps) => {
  const prefixList = getCountries().map((countryCode) => ({
    countryCode,
    callingCode: `+${getCountryCallingCode(countryCode)}`,
  }))

  return (
    <FormControl className={styles['phone-prefix-wrapper']} margin="dense">
      <InputLabel id="prefix-label">Prefix</InputLabel>
      <Select
        labelId="prefix-label"
        label="Prefix"
        onChange={handleChange}
      >
        {
          prefixList.map(p => (
            <MenuItem 
              value={p.callingCode}
              key={p.callingCode}
            >
              {p.callingCode} - {p.countryCode}
            </MenuItem>
          ))
        }
      </Select>
    </FormControl>
  )
}

export default PhonePrefixSelect
